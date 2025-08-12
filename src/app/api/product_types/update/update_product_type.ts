import { TxType } from "@/constants/api/types/db_types";
import db from "@/db/client";
import { SessionSchemaDetails } from "../../middlewares/models";
import { UpdateProductTypeRequest } from "./models";
import { InferInsertModel, eq } from "drizzle-orm";
import { audits, productTypes } from "@/db/schema";
import { CustomAPIError } from "@/utils/api/custom_error";
import { MODULE } from "@/constants/api/enums/module_names";
import { AUDIT_ACTION } from "@/constants/api/enums/audit_actions";

export const ExecuteUpdateProductType = async (
  req: UpdateProductTypeRequest,
  session: SessionSchemaDetails,
): Promise<[object, number]> => {
  const [res, statusCode] = await db.transaction(async (tx) => {
    try {
      const res = await updateProductType(req, session, tx);
      return [res, 200];
    } catch (error) {
      try {
        tx.rollback();
      } finally {
        throw error;
      }
    }
  });

  return [res, statusCode];
};

const updateProductType = async (
  req: UpdateProductTypeRequest,
  session: SessionSchemaDetails,
  tx: TxType,
): Promise<[object, number]> => {
  const existingProductType = await tx
    .select({
      id: productTypes.id,
      name: productTypes.name,
      fileNameUsed: productTypes.fileNameUsed,
      productTypeCode: productTypes.productTypeCode,
      identifierCode: productTypes.identifierCode,
      isActive: productTypes.isActive,
    })
    .from(productTypes)
    .where(eq(productTypes.id, req.id));

  if (existingProductType.length === 0) {
    throw new CustomAPIError({
      clientMessage: `Product type with ID ${req.id} does not exist!`,
      innerError: `Product type with ID ${req.id} does not exist!`,
      statusCode: 404,
    });
  }

  const payload = getUpdateProductTypePayload(req, existingProductType[0]);

  if (Object.keys(payload).length === 0) {
    return [{ message: "No changes made to the product type!" }, 200];
  }

  await tx.update(productTypes).set(payload).where(eq(productTypes.id, req.id));

  type auditInsert = InferInsertModel<typeof audits>;
  const auditPayload: auditInsert = {
    objectId: req.id,
    object: MODULE.API_PRODUCT_TYPES,
    action: AUDIT_ACTION.UPDATE,
    data: payload,
    userId: session.id,
  };

  await tx.insert(audits).values(auditPayload);

  return [{ message: "Product type updated successfully!" }, 200];
};

const getUpdateProductTypePayload = (
  req: UpdateProductTypeRequest,
  existingProductType: {
    id: string;
    name: string;
    fileNameUsed: string;
    productTypeCode: string;
    identifierCode: string | null;
    isActive: boolean;
  },
): Partial<InferInsertModel<typeof productTypes>> => {
  const payload: Partial<InferInsertModel<typeof productTypes>> = {};

  if (req.name && req.name !== existingProductType.name) {
    payload.name = req.name;
  }
  if (
    req.fileNameUsed &&
    req.fileNameUsed !== existingProductType.fileNameUsed
  ) {
    payload.fileNameUsed = req.fileNameUsed;
  }
  if (
    req.productTypeCode &&
    req.productTypeCode !== existingProductType.productTypeCode
  ) {
    payload.productTypeCode = req.productTypeCode;
  }
  if (
    req.identifierCode &&
    req.identifierCode !== existingProductType.identifierCode
  ) {
    payload.identifierCode = req.identifierCode;
  }
  if (
    req.isActive !== undefined &&
    req.isActive !== existingProductType.isActive
  ) {
    payload.isActive = req.isActive;
  }

  return payload;
};
