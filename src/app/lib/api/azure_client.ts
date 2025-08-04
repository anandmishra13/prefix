import { getAzureAuthToken } from "@/utils/api/get_azure_auth_token";
import { deleteItemFromCache } from "./in_mem_cache";
import { AZURE_ACCESS_TOKEN } from "@/constants/api/constants/azure_access_token";
import { CustomAPIError } from "@/utils/api/custom_error";

interface RequestOptions {
  body?: string | null;
  headers?: Record<string, string>;
  authRequired?: boolean;
}

export async function azureApiRequest(
  method: string,
  url: string,
  options: RequestOptions = {},
  generalClientErrMsg: string = "Something went wrong with Pipeline! Please try after sometime, or contact administrator.",
) {
  const { body = null, headers = {}, authRequired = true } = options;

  const fetchHeaders: Record<string, string> = { ...headers };

  if (authRequired) fetchHeaders["Authorization"] = await getAzureAuthToken();

  const fetchOptions: RequestInit = {
    method,
    headers: fetchHeaders,
  };

  if (body) fetchOptions.body = body;

  try {
    let response = await fetch(url, fetchOptions);
    if (response.status !== 200) {
      deleteItemFromCache(AZURE_ACCESS_TOKEN);

      fetchHeaders["Authorization"] = await getAzureAuthToken();

      fetchOptions.headers = fetchHeaders;

      response = await fetch(url, fetchOptions);
    }

    if (response.status !== 200) {
      throw new CustomAPIError({
        clientMessage: generalClientErrMsg,
        innerError: await getErrMessage(response),
        statusCode: 500,
      });
    }

    return response;
  } catch (error) {
    throw new CustomAPIError({
      clientMessage: generalClientErrMsg,
      innerError: error,
      statusCode: 500,
    });
  }
}

const getErrMessage = async (response: Response) => {
  const contentLength = response.headers.get("content-length");
  const statusText = response.statusText;
  const statusCode = response.status;
  if (contentLength && parseInt(contentLength, 10) > 0) {
    try {
      const rawClone = response.clone();
      return `${statusCode}: ${await rawClone.text()}`;
    } catch {
      return `${statusCode}: ${statusText}`;
    }
  } else {
    return `${statusCode}: ${statusText}`;
  }
};
