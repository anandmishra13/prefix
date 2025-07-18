import { CustomAPIError } from "@/utils/api/custom_error";
import * as XLSX from "xlsx";
import z from "zod";
import { CFCOFileFieldsSchema } from "../common_models/cfco_file_fields_schema";
export const validateHeaders = (sheet: XLSX.WorkSheet) => {
  const headers = XLSX.utils.sheet_to_json(sheet, {
    header: 1,
    range: 0,
  })[0] as string[];

  if (!headers || headers.length === 0) {
    throw new CustomAPIError({
      clientMessage: "No headers found in the CFCO sheet!",
      innerError: "Sheet appears to be empty or has no headers",
      statusCode: 400,
    });
  }

  const normalizedHeaders = headers
    .map((header) => String(header || "").trim())
    .filter((header) => header !== ""); // Remove empty headers

  const { requiredHeaders } =
    getHeadersFromZodSchemaAlternative(CFCOFileFieldsSchema);

  const missingHeaders = requiredHeaders.filter(
    (required) => !normalizedHeaders.includes(required),
  );

  if (missingHeaders.length > 0) {
    throw new CustomAPIError({
      clientMessage: `Missing required column headers: ${missingHeaders.join(", ")}`,
      innerError: `Required headers not found: ${missingHeaders.join(", ")}. Found headers: ${normalizedHeaders.join(", ")}`,
      statusCode: 400,
    });
  }
};

export const getHeadersFromZodSchemaAlternative = <T extends z.ZodRawShape>(
  schema: z.ZodObject<T>,
) => {
  const shape = schema.shape;
  const requiredHeaders: string[] = [];
  const optionalHeaders: string[] = [];

  for (const [fieldName, fieldSchema] of Object.entries(shape)) {
    try {
      fieldSchema.parse(undefined);
      optionalHeaders.push(fieldName);
    } catch {
      requiredHeaders.push(fieldName);
    }
  }

  return {
    requiredHeaders,
    optionalHeaders,
  };
};
