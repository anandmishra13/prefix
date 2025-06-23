// models.ts
import { z } from "zod";

export const CFCODataSchema = z.object({
  Type: z.string(), // "CF" or "CO"
  Identifier: z.string(),
  Description: z.string(),
  Parent: z.string(),
  "Comment 1": z.string().optional(),
  "Comment 2": z.string().optional(),
});

export const CFCODataArraySchema = z.array(CFCODataSchema);

export type CFCODataRow = z.infer<typeof CFCODataSchema>;
