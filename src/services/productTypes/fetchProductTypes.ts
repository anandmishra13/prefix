import { ApiProductType, Option } from "@/interfaces/productType";
import apiReq from "@/utils/axiosInstance";

export const fetchProductTypes = async (
  originProduct?: string,
): Promise<Option[]> => {
  const requestBody = {
    filters: originProduct ? { productTypeCode: originProduct } : {},
    includeFields: {
      productTypes: ["id", "name", "isActive", "productTypeCode"],
      users: ["name", "azureUserId"],
    },
    sortBy: "updatedAt",
    orderBy: "desc",
    includeUserDetails: true,
    maxPageLimit: true,
    pageLimit: 1,
    page: 1,
  };

  const encoded = encodeURIComponent(JSON.stringify(requestBody));
  const res = await apiReq.get(`/api/product_types/list?data=${encoded}`);

  const responseData = await res.data;
  const productTypes: ApiProductType[] = responseData?.list || [];

  return productTypes.map((type) => ({
    value: type.id,
    label: type.name,
    productTypeCode: type.productTypeCode,
  }));
};
