import { z } from "zod";

export const PaxTagsSchema = z.object({
  value: z.array(
    z.object({
      objectId: z.string(),
      name: z.string(),
      isLatest: z.boolean().optional(),
    }),
  ),
  count: z.number(),
});

export type PaxTagsSchemaType = z.infer<typeof PaxTagsSchema>;
