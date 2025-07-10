import z from "zod";

export const ListUsersPermissionsRequestSchema = z.object({
  azureAdRoles: z.array(z.string()),
});

export type ListUsersPermissionsRequest = z.infer<
  typeof ListUsersPermissionsRequestSchema
>;
