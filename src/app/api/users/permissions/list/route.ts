import { NextRequest, NextResponse } from "next/server";
import { ListUsersPermissionsRequestSchema } from "./models";
import { ExecuteListUserPermissions } from "./list_user_permissions";
import { applyCustomMiddlewares } from "../../../middlewares/apply_middlewares";
import { CustomAPIError } from "@/utils/api/custom_error";
import { ZodError } from "zod";

export async function GET(request: NextRequest) {
  try {
    const session = await applyCustomMiddlewares(request);

    const payload = {
      azureAdRoles: session.azureAdRoles,
    };

    const reqJson = ListUsersPermissionsRequestSchema.parse(payload);

    const [res, statusCode] = await ExecuteListUserPermissions(reqJson);

    return NextResponse.json(res, { status: statusCode });
  } catch (error) {
    const { clientMessage, innerError, statusCode, traceback } = (() => {
      if (error instanceof ZodError) {
        const message = error.issues.map((i) => i.message).join("; ");
        return {
          clientMessage: message,
          statusCode: 400,
          innerError: message,
          traceback: error.stack,
        };
      } else if (error instanceof CustomAPIError) {
        return {
          clientMessage: error.clientMessage,
          innerError: error.innerError,
          statusCode: error.statusCode,
          traceback: error.stack,
        };
      }
      return {
        clientMessage:
          "Error fetching user permissions! Please try after sometime.",
        innerError: error,
        statusCode: 400,
        traceback: error instanceof Error ? error.stack : null,
      };
    })();

    console.error(clientMessage, error);

    return NextResponse.json(
      {
        message: clientMessage,
        error: innerError,
        traceback: traceback,
      },
      { status: statusCode },
    );
  }
}
