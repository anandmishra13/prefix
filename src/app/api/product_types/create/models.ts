import z from "zod";

export const CreateProductTypeRequestSchema = z.object({
  name: z.string().min(1, "Name is required"),
  fileNameUsed: z.string().min(1, "File name is required"),
  productTypeCode: z.string().min(1, "Product type code is required"),
  identifierCode: z.string().min(1, "Identifier code is required"),
});

export type CreateProductTypeRequest = z.infer<
  typeof CreateProductTypeRequestSchema
>;
