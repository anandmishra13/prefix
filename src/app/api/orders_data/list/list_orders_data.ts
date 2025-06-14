import { tactonApiRequest } from "@/app/lib/tacton_client";
import { ListOrdersDataRequest } from "./models";
import { REQUEST_METHODS } from "@/constants/common/enums/request_methods";
import { xmlStringToJson } from "@/utils/api/xml_to_json";
import { normalizeAttributes, NormalizeAttributesType } from "@/utils/api/normalize_attributes";

interface Attr {
  name: string
  value?: string
}

interface ResourceItem {
  attributes?: {attribute: Attr[]} | NormalizeAttributesType
  [key: string]: unknown
}

interface TactonJSONData {
  list?: {
    resource?: ResourceItem[]
  }
}

export const ExecuteListOrdersData = async (req: ListOrdersDataRequest): Promise<[object, number]> => {
  let queryString = `?`;

  queryString = applyFiltersForData(queryString, req.filters);

  queryString = applyExcludeFields(queryString, req.excludeFields);

  queryString = applySortingAndOrdering(req, queryString);

  queryString = applyPagination(req, queryString);

  const result = await getData(queryString);

  const paginationData = await getPaginationData(req);

  return [{...result, ...paginationData}, 200];
}


const applyFiltersForData = (queryString: string, reqFilters: ListOrdersDataRequest['filters']): string => {
  for (const key in reqFilters) {
    if (Object.prototype.hasOwnProperty.call(reqFilters, key)) {
      queryString += `&where=${key}=${(reqFilters as Record<string, string>)[key]}`;
    }
  }

  return queryString;
}

const applyExcludeFields = (queryString: string, excludeFields: string[]): string => {
  for (const field of excludeFields) {
    queryString += `&excludeAttribute=${field}`;
  }

  return queryString;
}

const applySortingAndOrdering = (req: ListOrdersDataRequest, queryString: string): string => {
  return `${queryString}&order=${req.orderBy}&sort=${req.sortBy}`;
}

const applyPagination = (req: ListOrdersDataRequest, queryString: string): string => {
  return `${queryString}&limit=${req.pageLimit}&offset=${req.pageLimit*(req.page-1)}`;
}

const getData = async (queryString: string): Promise<object> => {
  const url = `${process.env.TACTON_BASE_URL}/${process.env.TACTON_API_VERSION}/InstalledBase/list${queryString}`;

  const res = await tactonApiRequest(REQUEST_METHODS.GET, url, {
    headers: {
      'Content-Type': 'application/xml',
    }
  });

  const resXML = await res.text();

  const resJSON = await xmlStringToJson(resXML) as object;

  return normalizeResDataAndAddSubVersions(resJSON);
}

const normalizeResDataAndAddSubVersions = (data: TactonJSONData) => {
  let result = { list: data?.list?.resource || []};
  let itemNumbers: Array<string> = [];

  result.list.forEach((item) => {
    item.attributes = normalizeAttributes(item.attributes?.attribute as Attr[] || []) as NormalizeAttributesType;
    if(item.attributes?.itemNumber) itemNumbers.push(item.attributes.itemNumber);
  });

  //todo

  return [result, itemNumbers];
}

const getPaginationData = async (req: ListOrdersDataRequest) => {
  return { 
    page: req.page,
    pageLimit: req.pageLimit,
  }
}
