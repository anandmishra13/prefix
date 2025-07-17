import { z } from "zod";

export const CFCOFileFieldsSchema = z
  .object({
    Type: z.string().min(1, "Type cannot be empty"),
    Identifier: z.string().min(1, "Identifier cannot be empty"),
    Description: z.string().min(1, "Description cannot be empty"),
    Parent: z.string().min(1, "Parent cannot be empty"),
    Comment: z.string().optional().default(""),
  })
  .strip();

export type CFCOFileFieldsSchemaType = z.infer<typeof CFCOFileFieldsSchema>;
