import {
  DEFAULT_ALARM_SERVER_AREA,
  DEFAULT_DATA_SERVER_AREA,
  DEFAULT_PROCESS_AREA,
  DEFAULT_PRODUCT_NO,
  DEFAULT_UNIT_ID,
} from "@/constants/common/constants/default_system_fields";
import { FieldItem } from "@/interfaces/editProduct";
import { ProductDetailData } from "@/interfaces/editProduct";

export const systemField: FieldItem[] = [
  {
    label: "Product No.",
    key: "productNo",
    value: DEFAULT_PRODUCT_NO,
  },
  {
    label: "Unit ID",
    key: "unitId",
    value: DEFAULT_UNIT_ID,
  },
  {
    label: "Data Server Area",
    key: "dataServerArea",
    value: DEFAULT_DATA_SERVER_AREA,
  },
  {
    label: "Alarm Server Area",
    key: "alarmServerArea",
    value: DEFAULT_ALARM_SERVER_AREA,
  },
  {
    label: "Process Area",
    key: "processArea",
    value: DEFAULT_PROCESS_AREA,
  },
];

export const ProductDetail: ProductDetailData = {
  productType: "",
  orderId: "",
  cfcoVersion: "",
  finalizedAt: "",
  submissionHistory: "",
  version: 0,
};
