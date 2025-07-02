import { z } from "zod";

export const GetCloneOrderDataSchema = z.object({
  orderHistoryId: z.string().uuid(),
  includeDecodedData: z.boolean().optional().default(false),
  includeEncodedData: z.boolean().optional().default(false),
});

export type GetCloneOrderDataRequest = z.infer<typeof GetCloneOrderDataSchema>;
