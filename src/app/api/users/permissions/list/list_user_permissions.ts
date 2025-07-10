import { permissions, roleMappings, rolePermissions } from "@/db/schema";
import { ListUsersPermissionsRequest } from "./models";
import db from "@/db/client";
import { eq, and, inArray } from "drizzle-orm";

export const ExecuteListUserPermissions = async (
  req: ListUsersPermissionsRequest,
): Promise<[object, number]> => {
  const res = await db
    .select({
      id: permissions.id,
      moduleName: permissions.moduleName,
      action: permissions.action,
    })
    .from(roleMappings)
    .innerJoin(
      rolePermissions,
      eq(roleMappings.id, rolePermissions.roleMappingId),
    )
    .innerJoin(permissions, eq(rolePermissions.permissionId, permissions.id))
    .where(and(inArray(roleMappings.azureAdRole, req.azureAdRoles)));

  return [res, 200];
};
