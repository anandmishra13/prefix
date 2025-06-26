import { NextRequest } from "next/server";

export const validateToken = async (request: NextRequest) => {
  //todo: if all these three not present then return next response with error
  const sessionData = {
    azureAdRole: request.headers.get("azureAdRole") || "",
    name: request.headers.get("name") || "",
    azureUserId: request.headers.get("azureUserId") || "",
  };

  return sessionData;
};
