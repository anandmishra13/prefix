import { z } from "zod";

export const SessionSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  azureAdRole: z.string(),
  azureUserId: z.string(),
  isActive: z.boolean(),
});

export type SessionSchemaDetails = z.infer<typeof SessionSchema>;
