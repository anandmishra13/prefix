import { NextRequest } from "next/server";
import { validateToken } from "./validate_token";
import { findOrInitUser } from "./find_or_init_user";
import { verifyPermissions } from "./verify_permissions";

export const applyCustomMiddlewares = async (request: NextRequest) => {
  const { pathname } = new URL(request.url);
  const { azureUserId, name, azureAdRole } = await validateToken(request);
  const session = await findOrInitUser(azureUserId, name);
  await verifyPermissions(pathname, azureAdRole);

  return session;
};
