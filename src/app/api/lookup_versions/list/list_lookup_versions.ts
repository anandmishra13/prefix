import { count, eq, ilike, and, SQL, getTableColumns, AnyColumn,  } from 'drizzle-orm';
import type { SelectedFields, PgColumn } from 'drizzle-orm/pg-core';
import db from '@/db/client';
import { lookupVersions, productTypes } from '@/db/schema';
import { lookupEntriesColumnnsType, lookupVersionsColumnnsType } from '@/constants/api/types/columnTypes';
import { productTypesColumnns, lookupVersionsColumnns } from '@/db/columns';
import { ListLookupVersionsRequest } from './models';
import { getDrizzleOrder } from '@/utils/api/drizzleOrder';
import type { OrderByType } from '@/constants/api/types/orderByType';

const ALLOWED_SORT_BY = ["productTypeName", "versionName", "id", "updatedAt"];
const DIRECT_FILTERS = ["id", "versionName", "uploadedByUserId", "productTypeId"];
const INDIRECT_ILIKE_FILTERS = ["productTypeName", "remarks", "fileName"];
const INDIRECT_FILTERS = []

type QueryType = ReturnType<typeof getQuery>;
type CountQueryType = ReturnType<typeof getCountQuery>;

export const ExecuteListLookupVersions = async (req: ListLookupVersionsRequest): Promise<[object, number]> => {
    let query = getQuery(req);

    query = applyFiltersForData(query, req.filters);

    query = applySortingAndOrdering(req, query);

    query = applyPagination(req, query);

    const result = await getData(query);

    const paginationData = await getPaginationData(req);

    return [{...result, ...paginationData}, 200];
};

const getQuery = (req: ListLookupVersionsRequest) => {
  let query = db.select(getSelectFields(req)).from(lookupVersions).$dynamic();
  query = query.innerJoin(productTypes, eq(lookupVersions.productTypeId, productTypes.id));

  return query;
};

const getCountQuery = (req: ListLookupVersionsRequest) => {
  let query = db.select({ count: count() }).from(lookupVersions).$dynamic();
  query = query.innerJoin(productTypes, eq(lookupVersions.productTypeId, productTypes.id));

  return query;
};

const getSelectFields = (req: ListLookupVersionsRequest) => {
    let selectFields = {} as SelectedFields;
    
    if (req.includeProductTypeInfo === true) selectFields.productTypeName = productTypesColumnns.name;

    if (!req.includeFields || req.includeFields.length === 0) {
        return { ...lookupVersionsColumnns, ...selectFields };
    }
    
    req.includeFields.forEach((field) => {
        if (field in lookupVersionsColumnns) {
            selectFields[field] = lookupVersionsColumnns[field as keyof lookupVersionsColumnnsType];
        }
    });

    return selectFields;
};

const applyFiltersForData = (query: QueryType, reqFilters: ListLookupVersionsRequest['filters']) => {
  return query.where(and(...applyDirectFilters(reqFilters), ...applyIndirectIlikeFilters(reqFilters), ...applyIndirectFilters(reqFilters)));
};

const applyFiltersForCount = (query: CountQueryType, reqFilters: ListLookupVersionsRequest['filters']) => {
  return query.where(and(...applyDirectFilters(reqFilters), ...applyIndirectIlikeFilters(reqFilters), ...applyIndirectFilters(reqFilters)));
};

const applyDirectFilters = (reqFilters: ListLookupVersionsRequest['filters']): Array<SQL> => {
    let newFilters: Array<SQL> = [];

    for (const filter of DIRECT_FILTERS) {
        if (filter in reqFilters && reqFilters[filter as keyof typeof reqFilters] !== undefined) {
            const column = lookupVersionsColumnns[filter as keyof lookupVersionsColumnnsType];
            newFilters.push(eq(column as PgColumn, reqFilters[filter as keyof typeof reqFilters]));
        }
    }

    return newFilters;
}

const applyIndirectIlikeFilters = (reqFilters: ListLookupVersionsRequest['filters']): Array<SQL> => {
    let newFilters: Array<SQL> = [];

    for (const filter of INDIRECT_ILIKE_FILTERS) {
        if (filter in reqFilters && reqFilters[filter as keyof typeof reqFilters] !== undefined) {
            const column = lookupVersionsColumnns[filter as keyof lookupVersionsColumnnsType];
            newFilters.push(ilike(column, `%${reqFilters[filter as keyof typeof reqFilters]}%`));
        }
    }

    return newFilters;
}

const applyIndirectFilters = (reqFilters: ListLookupVersionsRequest['filters']): Array<SQL> => {
    let newFilters: Array<SQL> = [];

    return newFilters;
}

const applyPagination = (req: ListLookupVersionsRequest, query: QueryType) => {
    if (req.maxPageLimit) return query;
    
    return query.limit(req.pageLimit).offset((req.page - 1) * req.pageLimit);
}

const applySortingAndOrdering = (req: ListLookupVersionsRequest, query: QueryType) => {
    if (!ALLOWED_SORT_BY.includes(req.sortBy)) {
      throw new Error(`Invalid sortBy value: ${req.sortBy}`);
    }

    return query.orderBy((getDrizzleOrder(req.orderBy as OrderByType))(lookupVersions[req.sortBy as keyof lookupVersionsColumnnsType]));
};

const getData = async (query: QueryType) => {
  const rows = await query;
  
  return { list: rows };
};

const getPaginationData = async (req: ListLookupVersionsRequest) => {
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
