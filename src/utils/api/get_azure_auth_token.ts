import { getItemFromCache, setItemInCache } from "@/app/lib/api/in_mem_cache";
import { AZURE_ACCESS_TOKEN } from "@/constants/api/constants/azure_access_token";
import { ENVIRONMENT } from "@/constants/api/enums/environments";
import { CustomAPIError } from "./custom_error";
import { REQUEST_METHODS } from "@/constants/common/enums/request_methods";
import { azureApiRequest } from "@/app/lib/api/azure_client";

export const getAzureAuthToken = async () => {
  try {
    if (process.env.ENV !== ENVIRONMENT.PROD)
      return (
        "Basic " +
        btoa(`${process.env.AZURE_PAT_USERNAME!}:${process.env.AZURE_PAT!}`)
      );

    let accessToken: string | null | undefined =
      getItemFromCache(AZURE_ACCESS_TOKEN);

    if (accessToken) return accessToken;

    const res = await azureApiRequest(
      REQUEST_METHODS.POST,
      process.env.MICROSOFT_TOKEN_URL!,
      {
        body: getFormData().toString(),
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        authRequired: false,
      },
    );

    const parsedJSON = await res.json();

    accessToken = `Bearer ${parsedJSON.access_token as string}`;

    setItemInCache(AZURE_ACCESS_TOKEN, accessToken);

    return accessToken;
  } catch (error) {
    throw new CustomAPIError({
      clientMessage:
        "Failed to access the Pipeline! Please try after sometime, or contact Administrator.",
      innerError: `Error while fetching Pipeline access token: ${error instanceof Error ? error.message : error}`,
      statusCode: 500,
    });
  }
};

const getFormData = () => {
  return new URLSearchParams({
    client_id: process.env.PROD_SERVICE_ACC_CLIENT_ID!,
    client_secret: process.env.PROD_SERVICE_ACC_CLIENT_SECRET!,
    grant_type: process.env.PROD_SERVICE_ACC_GRANT_TYPE!,
    scope: process.env.PROD_SERVICE_ACC_SCOPE!,
  });
};
