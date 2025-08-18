import { ACTION } from "@/constants/api/enums/actions";
import { MODULE } from "@/constants/api/enums/module_names";
import { CustomAPIError } from "./custom_error";
import { ExecuteListPaxTags } from "@/app/api/pax_tags/list/list_pax_tags";
import { SessionSchemaDetails } from "@/app/api/middlewares/models";
import {
  DEFAULT_PRODUCT_NO,
  DEFAULT_UNIT_ID,
  DEFAULT_DATA_SERVER_AREA,
  DEFAULT_ALARM_SERVER_AREA,
  DEFAULT_PROCESS_AREA,
} from "@/constants/common/constants/default_system_fields";

export interface originalSystemFields {
  productNo: string;
  unitId: number;
  dataServerArea: string;
  alarmServerArea: string;
  processArea: string;
}

export interface authorizeEditChangeParams {
  systemFields: {
    productNo: string;
    unitId: number;
    dataServerArea: string;
    alarmServerArea: string;
    processArea: string;
    paxTag: string;
  };
  changedOrderData: {
    mappedSection: { [key: string]: string };
    unmappedSection: { [key: string]: string };
  };
}

export const authorizeEditChange = async (
  req: authorizeEditChangeParams,
  originalCFCOs: { [key: string]: string | null | undefined },
  featPermissions: SessionSchemaDetails["featPermissions"],
  isCloned: boolean,
  originalSystemFields?: originalSystemFields,
) => {
  for (const perm of featPermissions) {
    if (
      perm.moduleName === MODULE.API_ORDERS_DATA &&
      perm.action === ACTION.EDIT
    )
      return;
  }

  if (
    !(
      (await isPaxTagEdited(req.systemFields.paxTag, isCloned)) ||
      isSystemFieldsEdited(req.systemFields, isCloned, originalSystemFields) ||
      isCFCOsEdited(req.changedOrderData, originalCFCOs)
    )
  )
    return;

  throw new CustomAPIError({
    clientMessage: "Not authorized to edit order data!",
    innerError: "Not authorized to edit order data!",
    statusCode: 403,
  });
};

const isPaxTagEdited = async (paxTag: string, isCloned: boolean) => {
  if (isCloned) return false;
  return paxTag !== (await getDefaultPAxTag());
};

const getDefaultPAxTag = async (): Promise<string> => {
  const [paxTags] = (await ExecuteListPaxTags()) as [
    { value: Array<{ name: string; isLatest?: boolean }> },
    number,
  ];

  for (const tag of paxTags.value) {
    if (tag?.isLatest === true) return tag.name;
  }

  return "NA";
};

const isSystemFieldsEdited = (
  systemFields: authorizeEditChangeParams["systemFields"],
  isCloned: boolean = false,
  oldSystemFields: originalSystemFields | undefined,
) => {
  if (isCloned)
    return !(
      systemFields.productNo === oldSystemFields?.productNo &&
      systemFields.unitId.toString() === oldSystemFields?.unitId.toString() &&
      systemFields.dataServerArea === oldSystemFields?.dataServerArea &&
      systemFields.alarmServerArea === oldSystemFields?.alarmServerArea &&
      systemFields.processArea === oldSystemFields?.processArea
    );

  return !(
    systemFields.productNo === DEFAULT_PRODUCT_NO &&
    systemFields.unitId.toString() === DEFAULT_UNIT_ID &&
    systemFields.dataServerArea === DEFAULT_DATA_SERVER_AREA &&
    systemFields.alarmServerArea === DEFAULT_ALARM_SERVER_AREA &&
    systemFields.processArea === DEFAULT_PROCESS_AREA
  );
};

const isCFCOsEdited = (
  changedOrderData: authorizeEditChangeParams["changedOrderData"],
  originalCFCOs: { [key: string]: string | null | undefined },
) => {
  const finalChangedCFCOs = {
    ...changedOrderData.mappedSection,
    ...changedOrderData.unmappedSection,
  };

  const changedKeys = Object.keys(finalChangedCFCOs);
  const originalKeys = Object.keys(originalCFCOs);

  if (changedKeys.length !== originalKeys.length) {
    return true;
  }

  for (const key of changedKeys) {
    if (originalCFCOs[key] !== finalChangedCFCOs[key]) {
      return true;
    }
  }

  return false;
};
