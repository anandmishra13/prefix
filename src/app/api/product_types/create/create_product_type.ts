import db from "@/db/client";
import { SessionSchemaDetails } from "../../middlewares/models";
import { CreateProductTypeRequest } from "./models";
import { TxType } from "@/constants/api/types/db_types";
import { productTypes, audits } from "@/db/schema";
import { InferInsertModel, eq } from "drizzle-orm";
import { MODULE } from "@/constants/api/enums/module_names";
import { AUDIT_ACTION } from "@/constants/api/enums/audit_actions";
import { CustomAPIError } from "@/utils/api/custom_error";

export const ExecuteCreateProductType = async (
  req: CreateProductTypeRequest,
  session: SessionSchemaDetails,
): Promise<[object, number]> => {
  const [res, statusCode] = await db.transaction(async (tx) => {
    try {
      const res = await createProductType(req, session, tx);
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

const createProductType = async (
  req: CreateProductTypeRequest,
  session: SessionSchemaDetails,
  tx: TxType,
): Promise<[object, number]> => {
  type productTypeInsert = InferInsertModel<typeof productTypes>;
  const payload: productTypeInsert = {
    name: req.name,
    fileNameUsed: req.fileNameUsed,
    productTypeCode: req.productTypeCode,
    identifierCode: req.identifierCode,
    createdByUserId: session.id,
  };

  const existingProductType = await tx
    .select({ name: productTypes.name })
    .from(productTypes)
    .where(eq(productTypes.productTypeCode, req.productTypeCode))
    .limit(1);

  if (existingProductType.length > 0) {
    throw new CustomAPIError({
      clientMessage: `Product type with code ${req.productTypeCode} and name ${existingProductType[0].name} already exists!`,
      innerError: `Product type with code ${req.productTypeCode} and name ${existingProductType[0].name} already exists!`,
      statusCode: 400,
    });
  }

  const [{ productTypeId }] = await tx
    .insert(productTypes)
    .values(payload)
    .returning({
      productTypeId: productTypes.id,
    });

  type auditInsert = InferInsertModel<typeof audits>;
  const auditPayload: auditInsert = {
    objectId: productTypeId,
    object: MODULE.API_PRODUCT_TYPES,
    action: AUDIT_ACTION.CREATE,
    data: {
      name: req.name,
      fileNameUsed: req.fileNameUsed,
      productTypeCode: req.productTypeCode,
      identifierCode: req.identifierCode,
    },
    userId: session.id,
  };

  await tx.insert(audits).values(auditPayload);

  return [
    {
      message: `Sucessfully created ${req.name} Origin Product!`,
      id: productTypeId,
    },
    200,
  ];
};
