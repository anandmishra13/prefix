import { CustomAPIError } from "@/utils/api/custom_error";

export const ExecuteListPaxTags = async (): Promise<[object, number]> => {
  const apiUrl = process.env.PAX_TAGS_API_URL!;
  const username = process.env.AZURE_PAT_USERNAME!;
  const password = process.env.AZURE_PAT!;
  const credentials = btoa(`${username}:${password}`);

  const res = await fetch(apiUrl, {
    headers: {
      Authorization: `Basic ${credentials}`,
      "Content-Type": "application/json",
    },
  });

  if (res.status !== 200) {
    let message: string;
    try {
      const errBody = await res.json();
      message = errBody.message ?? JSON.stringify(errBody);
    } catch {
      message = await res.text();
    }
    throw new CustomAPIError({
      clientMessage: `HTTP ${res.status} – ${message}`,
      innerError: `HTTP ${res.status} – ${message}`,
      statusCode: res.status,
    });
  }

  const data = await res.json();
  return [data, 200];
};
