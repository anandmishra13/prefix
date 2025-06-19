import { PROMISE_STATUS } from "@/constants/common/enums/promise_statuses";
import { GetEditPageOrderDataRequest } from "./models";
import { lookupVersionsColNames, productTypesColNames } from "@/constants/api/constants/column_names";
import { ORDER_BY } from "@/constants/api/enums/orderBy";
import { ExecuteListLookupVersions } from "@/app/api/lookup_versions/list/list_lookup_versions";
import { ListLookupVersionsRequestSchema } from "@/app/api/lookup_versions/list/models";
import { INSTALLED_BASE_ATTRIBUTES as IBA } from "@/constants/api/enums/tacton_attributes";
import { INSTALLED_BASE_ATTRIBUTES_LIST } from "@/constants/api/constants/tacton_attributs_list";
import { giveDiffArr } from "@/utils/api/diff_arr";
import { ExecuteListOrdersData } from "../../list/list_orders_data";
import { ListOrdersDataRequestSchema } from "../../list/models";

interface ListLookupVersionsResponse {
  list: Array<{
    productTypeDetails: object,
    [key: string]: unknown
  }>,
  page: number,
  pageLimit: number,
  totalCount: number,
  totalPages: number,
}

interface ListOrdersDataResponse {
  list: Array<{
    attributes: object,
    [key: string]: unknown
  }>,
  page: number,
  pageLimit: number,
}


export const ExecuteGetEditPageOrderData = async (
  req: GetEditPageOrderDataRequest
): Promise<[object, number]> => {
  return [await getRespectiveCFCOs(await getDataFromTacton(req)), 200];

  // const metadataPromise = getAvailableMetadata(req);
  // const tactonPromise   = getDataFromTacton(req);

  const mappingsPromise = tactonPromise.then(
    async (tactonData) => {
      const mapping = await getRespectiveCFCOs(tactonData);
      return [tactonData, mapping] as const;
    }
  );

  // const [mappingRes, metadataRes] = await Promise.allSettled([
  //   mappingsPromise,
  //   metadataPromise,
  // ]);

  // if (mappingRes.status === PROMISE_STATUS.REJECTED) throw mappingRes.reason;
  // if (metadataRes.status === PROMISE_STATUS.REJECTED) throw metadataRes.reason;

  // const [tactonData, mappings] = mappingRes.value;
  // let metadata = metadataRes.value;

  // metadata = await updateMetadata(metadata);

  // const res = {
  //   metada: metadata,
  //   configurationString: tactonData.configurationString,
  //   mappings: mappings,
  // };

  return [{
    
  }, 200];
};

const getAvailableMetadata = async (req: GetEditPageOrderDataRequest) => {
  const payload = {
    filters: {
      productTypeCode: req.productTypeCode,
      productTypeIsActive: true
    },
    includeFields: {
      lookupVersions: [lookupVersionsColNames.id, lookupVersionsColNames.versionName, lookupVersionsColNames.createdAt],
      productTypes: [productTypesColNames.id, productTypesColNames.name, productTypesColNames.isActive],
    },
    includeUserDetails: false,
    sortBy: lookupVersionsColNames.createdAt,
    orderBy: ORDER_BY.DESC,
    pageLimit: 1,
    page: 1
  };

  const [data, _] = (await ExecuteListLookupVersions(ListLookupVersionsRequestSchema.parse(payload)))  as [ListLookupVersionsResponse, number];

  if (data.totalCount === 0 || data.list.length === 0) throw new Error("No Valid Lookup Version available!");

  const {productTypeDetails, ...rest} = data.list[0];

  return {
    lookupVersionDetails: rest,
    productTypeDetails: productTypeDetails
  }
}

const getDataFromTacton = async (req: GetEditPageOrderDataRequest) => {
  const includeFields = [IBA.ITEM_NUMBER, IBA.NAME, IBA.PRODUCT_FAMILY_FROM_ORIGIN_PRODUCT, IBA.ORIGIN_PRODUCT, IBA.CONFIGURATION_STRING, IBA.FINALIZED_DATE];

  const payload = {
    filters: {
      productTypeCode: req.productTypeCode,
      itemNumber: req.itemNumber,
      version: req.version
    },
    includeResourceDetails: false,
    excludeFields: giveDiffArr(INSTALLED_BASE_ATTRIBUTES_LIST, includeFields),
    pageLimit: 1,
    page: 1
  }

  const [res, _]  = ( await ExecuteListOrdersData(ListOrdersDataRequestSchema.parse(payload))) as [ListOrdersDataResponse, number];

  return res;
}

const getRespectiveCFCOs = async (tactonData) => {

}