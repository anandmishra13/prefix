import { z } from "zod";

export const CFCOFileFieldsSchema = z
  .object({
    Type: z.string(),
    Identifier: z.string(),
    Description: z.string(),
    Parent: z.string(),
  })
  .strip();

export type CFCOFileFieldsSchemaType = z.infer<typeof CFCOFileFieldsSchema>;
