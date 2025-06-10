import { eq, ilike, and, SQL, getTableColumns, aliasedTable, sql, inArray } from 'drizzle-orm';
import type { SelectedFields, PgColumn } from 'drizzle-orm/pg-core';
import db from '@/db/client';
import { lookupVersions, lookupEntries } from '@/db/schema';
import { ListLookupEntriesRequest } from './models';
import { getDrizzleOrder } from '@/utils/api/drizzleOrder';
import type { OrderByType } from '@/constants/api/types/orderByType';

const ALLOWED_SORT_BY = ["identifier", "createdAt"];
const DIRECT_FILTERS = ["id", "lookupVersionId", "type"];
const INDIRECT_ILIKE_FILTERS = ["parent", "identifier", "description"];
const OTHER_INDIRECT_FILTERS = ["identifiers", "uploadedByUserId", "productTypeId"];

const parentLookupEntries = aliasedTable(lookupEntries, 'parentLookupEntries');
const childLookupEntries  = aliasedTable(lookupEntries, 'childLookupEntries');

const lookupVersionColumns = getTableColumns(lookupVersions);
const parentLookupEntriesColumns = getTableColumns(parentLookupEntries);

type LookupVersionColumnsType = typeof lookupVersionColumns;
type LookupEntriesColumnsType = typeof parentLookupEntriesColumns;

type QueryType = ReturnType<typeof getQuery>;
type CountQueryType = ReturnType<typeof getCountQuery>;

export const ExecuteListProductEntries = async (req: ListLookupEntriesRequest): Promise<[object, number]> => {
    let query = getQuery(req);

    query = applyFiltersForData(query, req.filters);

    query = applyGroupBy(req, query);

    query = applySortingAndOrdering(req, query);

    query = applyPagination(req, query);

    const result = await getData(query);

    const paginationData = await getPaginationData(req);

    return [{...result, ...paginationData}, 200];
};

const getQuery = (req: ListLookupEntriesRequest) => {
    let query = db.select(getSelectFields(req)).from(parentLookupEntries).$dynamic();
    if (req.showMapping){
        query = query.leftJoin(childLookupEntries, eq(parentLookupEntries.identifier, childLookupEntries.parent));
    }

   return query.innerJoin(lookupVersions, eq(parentLookupEntries.lookupVersionId, lookupVersions.id));
};

const getCountQuery = (req: ListLookupEntriesRequest) => {
    let query = db.select({ 
        count: sql<number>`
        CAST(COUNT(DISTINCT ${parentLookupEntries.id}) AS INTEGER)
        `.as('distinctCount')
    }).from(parentLookupEntries).$dynamic();

    if (req.showMapping){
        query = query.leftJoin(childLookupEntries, eq(parentLookupEntries.identifier, childLookupEntries.parent));
    }

   return query.innerJoin(lookupVersions, eq(parentLookupEntries.lookupVersionId, lookupVersions.id));
};

const getSelectFields = (req: ListLookupEntriesRequest) => {
  let selectFields = {} as SelectedFields;

  if(req.showMapping) {
    selectFields = {
        availableIdentifiers: sql`COALESCE(
               json_agg(row_to_json(${childLookupEntries})) 
                 FILTER (WHERE ${childLookupEntries}.id IS NOT NULL),
               '[]'
             )`
        .as('availableIdentifiers'),
        ...selectFields
    };
  }

  if (!req.includeFields || req.includeFields.length === 0) {
      return { ...parentLookupEntriesColumns, ...selectFields };
  }
  
  req.includeFields.forEach((field) => {
      if (field in parentLookupEntriesColumns) {
          selectFields[field] = parentLookupEntriesColumns[field as keyof LookupEntriesColumnsType];
      }
  });

  return selectFields;
};

const applyFiltersForData = (query: QueryType, reqFilters: ListLookupEntriesRequest['filters']) => {
  return query.where(and(...applyDirectFilters(reqFilters), ...applyIndirectIlikeFilters(reqFilters), ...applyIndirectFilters(reqFilters)));
};

const applyFiltersForCount = (query: CountQueryType, reqFilters: ListLookupEntriesRequest['filters']) => {
  return query.where(and(...applyDirectFilters(reqFilters), ...applyIndirectIlikeFilters(reqFilters), ...applyIndirectFilters(reqFilters)));
};

const applyDirectFilters = (reqFilters: ListLookupEntriesRequest['filters']): Array<SQL> => {
    let newFilters: Array<SQL> = [];

    for (const filter of DIRECT_FILTERS) {
        if (filter in reqFilters && reqFilters[filter as keyof typeof reqFilters] !== undefined) {
            const column = parentLookupEntries[filter as keyof LookupEntriesColumnsType];
            newFilters.push(eq(column, reqFilters[filter as keyof typeof reqFilters]));
        }
    }

    return newFilters;
}

const applyIndirectIlikeFilters = (reqFilters: ListLookupEntriesRequest['filters']): Array<SQL> => {
    let newFilters: Array<SQL> = [];

    for (const filter of INDIRECT_ILIKE_FILTERS) {
        if (filter in reqFilters && reqFilters[filter as keyof typeof reqFilters] !== undefined) {
            const column = parentLookupEntries[filter as keyof LookupEntriesColumnsType];
            newFilters.push(ilike(column, `%${reqFilters[filter as keyof typeof reqFilters]}%`));
        }
    }

    return newFilters;
}

const applyIndirectFilters = (reqFilters: ListLookupEntriesRequest['filters']): Array<SQL> => {
    let newFilters: Array<SQL> = [];

    if(OTHER_INDIRECT_FILTERS.includes("uploadedByUserId") && "uploadedByUserId" in reqFilters && reqFilters.uploadedByUserId !== undefined) {
        newFilters.push(eq(lookupVersionColumns.uploadedByUserId, reqFilters.uploadedByUserId));
    }

    if(OTHER_INDIRECT_FILTERS.includes("identifiers") && "identifiers" in reqFilters && reqFilters.identifiers !== undefined) {
        newFilters.push(inArray(parentLookupEntries.identifier, reqFilters.identifiers));
    }

    return newFilters;
}

const applyGroupBy = (req: ListLookupEntriesRequest, query: QueryType) => {
    if (req.showMapping) {
        let groupByFields: Array<PgColumn> = [];

        req.includeFields.forEach((field) => {
            if (field in parentLookupEntriesColumns) {
                const column = parentLookupEntriesColumns[field as keyof LookupEntriesColumnsType];
                groupByFields.push(column as PgColumn);
            }
        });

        if (!req.includeFields || req.includeFields.length === 0) {
            groupByFields = [ ...Object.values(parentLookupEntriesColumns) , ...groupByFields ];
        }

        return query.groupBy(...groupByFields);
    }

    return query;
}

const applyPagination = (req: ListLookupEntriesRequest, query: QueryType) => {
    if (req.maxPageLimit) return query;
    
    return query.limit(req.pageLimit).offset((req.page - 1) * req.pageLimit);
}

const applySortingAndOrdering = (req: ListLookupEntriesRequest, query: QueryType) => {
    if (!ALLOWED_SORT_BY.includes(req.sortBy)) {
      throw new Error(`Invalid sortBy value: ${req.sortBy}`);
    }

    return query.orderBy((getDrizzleOrder(req.orderBy as OrderByType))(parentLookupEntries[req.sortBy as keyof LookupEntriesColumnsType]));
};

const getData = async (query: QueryType) => {
  const rows = await query;
  
  return { list: rows };
};

const getPaginationData = async (req: ListLookupEntriesRequest) => {
  let paginationData = {
    page: req.page,
    pageLimit: req.pageLimit,
    totalCount: 0,
    totalPages: 0
  }

  const res = await applyFiltersForCount(getCountQuery(req), req.filters);

  paginationData.totalCount = (res[0]?.count ?? 0) as number;
  paginationData.totalPages = Math.ceil(paginationData.totalCount / req.pageLimit);

  return paginationData;
}
