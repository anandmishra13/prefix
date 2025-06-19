import { z } from "zod";

export const GetEditPageOrderDataSchema = z.object({
  productTypeCode: z.string(),
  itemNumber: z.string(),
  version: z.string()
});

export type GetEditPageOrderDataRequest = z.infer<typeof GetEditPageOrderDataSchema>;
