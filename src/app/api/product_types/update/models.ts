import z from "zod";

export const UpdateProductTypeRequestSchema = z.object({
  id: z.string().uuid("Invalid UUID format"),
  name: z.string().optional(),
  fileNameUsed: z.string().optional(),
  productTypeCode: z.string().optional(),
  identifierCode: z.string().optional(),
  isActive: z.boolean().optional(),
});

export type UpdateProductTypeRequest = z.infer<
  typeof UpdateProductTypeRequestSchema
>;
