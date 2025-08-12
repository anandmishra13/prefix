import { NextRequest, NextResponse } from "next/server";
import { CreateProductTypeRequestSchema } from "./models";
import { ExecuteCreateProductType } from "./create_product_type";
import { applyCustomMiddlewares } from "../../middlewares/apply_middlewares";
import { CustomAPIError } from "@/utils/api/custom_error";
import { ZodError } from "zod";

export async function POST(request: NextRequest) {
  try {
    const session = await applyCustomMiddlewares(request);

    const body = await request.json();

    const reqJson = CreateProductTypeRequestSchema.parse(body);

    const [res, statusCode] = await ExecuteCreateProductType(reqJson, session);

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
          "Error creating product type! Please try after sometime.",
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
