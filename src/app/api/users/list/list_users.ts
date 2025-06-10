import { count, eq, ilike, and, SQL } from 'drizzle-orm';
import type { SelectedFields, PgColumn } from 'drizzle-orm/pg-core';
import db from '@/db/client';
import { users } from '@/db/schema';
import { usersColumnsType } from '@/constants/api/types/columnTypes';
import { usersColumnns } from '@/db/columns';
import { getDrizzleOrder } from '@/utils/api/drizzleOrder';
import type { OrderByType } from '@/constants/api/types/orderByType';
import { ListUsersRequest } from './models';

const ALLOWED_SORT_BY = ["name", "createdAt", "updatedAt"];
const DIRECT_FILTERS = ["id", "azureUserId", "isActive"];
const INDIRECT_ILIKE_FILTERS = ["name"];
const INDIRECT_FILTERS = []

type QueryType = ReturnType<typeof getQuery>;
type CountQueryType = ReturnType<typeof getCountQuery>;

export const ExecuteListUsers = async (req: ListUsersRequest): Promise<[object, number]> => {
    let query = getQuery(req);

    query = applyFiltersForData(query, req.filters);

    query = applySortingAndOrdering(req, query);

    query = applyPagination(req, query);

    const result = await getData(query);

    const paginationData = await getPaginationData(req);

    return [{...result, ...paginationData}, 200];
};

const getQuery = (req: ListUsersRequest) => {
   return db.select(getSelectFields(req)).from(users).$dynamic();
};

const getCountQuery = (req: ListUsersRequest) => {
    return db.select({ count: count() }).from(users).$dynamic();
};

const getSelectFields = (req: ListUsersRequest) => {
  let selectFields = {} as SelectedFields;

  if (!req.includeFields || req.includeFields.length === 0) {
      return { ...usersColumnns, ...selectFields };
  }
  
  req.includeFields.forEach((field) => {
      if (field in usersColumnns) {
          selectFields[field] = usersColumnns[field as keyof usersColumnsType];
      }
  });

  return selectFields;
};

const applyFiltersForData = (query: QueryType, reqFilters: ListUsersRequest['filters']) => {
  return query.where(and(...applyDirectFilters(reqFilters), ...applyIndirectIlikeFilters(reqFilters), ...applyIndirectFilters(reqFilters)));
};

const applyFiltersForCount = (query: CountQueryType, reqFilters: ListUsersRequest['filters']) => {
  return query.where(and(...applyDirectFilters(reqFilters), ...applyIndirectIlikeFilters(reqFilters), ...applyIndirectFilters(reqFilters)));
};

const applyDirectFilters = (reqFilters: ListUsersRequest['filters']): Array<SQL> => {
    let newFilters: Array<SQL> = [];

    for (const filter of DIRECT_FILTERS) {
        if (filter in reqFilters && reqFilters[filter as keyof typeof reqFilters] !== undefined) {
            const column = usersColumnns[filter as keyof usersColumnsType];
            newFilters.push(eq(column as PgColumn, reqFilters[filter as keyof typeof reqFilters]));
        }
    }

    return newFilters;
}

const applyIndirectIlikeFilters = (reqFilters: ListUsersRequest['filters']): Array<SQL> => {
    let newFilters: Array<SQL> = [];

    for (const filter of INDIRECT_ILIKE_FILTERS) {
        if (filter in reqFilters && reqFilters[filter as keyof typeof reqFilters] !== undefined) {
            const column = usersColumnns[filter as keyof usersColumnsType];
            newFilters.push(ilike(column, `%${reqFilters[filter as keyof typeof reqFilters]}%`));
        }
    }

    return newFilters;
}

const applyIndirectFilters = (reqFilters: ListUsersRequest['filters']): Array<SQL> => {
    let newFilters: Array<SQL> = [];

    return newFilters;
}

const applyPagination = (req: ListUsersRequest, query: QueryType) => {
    if (req.maxPageLimit) return query;
    
    return query.limit(req.pageLimit).offset((req.page - 1) * req.pageLimit);
}

const applySortingAndOrdering = (req: ListUsersRequest, query: QueryType) => {
    if (!ALLOWED_SORT_BY.includes(req.sortBy)) {
      throw new Error(`Invalid sortBy value: ${req.sortBy}`);
    }

    return query.orderBy((getDrizzleOrder(req.orderBy as OrderByType))(usersColumnns[req.sortBy as keyof usersColumnsType]));
};

const getData = async (query: QueryType) => {
  const rows = await query;
  
  return { list: rows };
};

const getPaginationData = async (req: ListUsersRequest) => {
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
