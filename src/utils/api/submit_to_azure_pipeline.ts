import { REQUEST_METHODS } from "@/constants/common/enums/request_methods";

export interface SubmitToPipelineTemplateParamsExceptConfig {
  productId: string;
  serialNumber: string;
  productNo: string;
  unitId: string;
  dataServerArea: string;
  alarmServerArea: string;
  processArea: string;
}

export const submitToPipeline = async (
  paxTag: string,
  templateParameters: SubmitToPipelineTemplateParamsExceptConfig,
  decodedChangedOrderData: object,
) => {
  const configString = JSON.stringify(decodedChangedOrderData);
  const escapedConfigString = JSON.stringify(configString);

  const payload = {
    resources: {
      repositories: {
        self: {
          refName: paxTag,
        },
      },
    },
    templateParameters: {
      config: escapedConfigString,
      ...templateParameters,
    },
  };

  console.log(
    "Submitting to Azure Pipeline with payload:",
    JSON.stringify(payload),
  );

  const apiUrl = process.env.AZURE_PIPELINE_URL!;
  const username = process.env.AZURE_PAT_USERNAME!;
  const password = process.env.AZURE_PAT!;
  const credentials = btoa(`${username}:${password}`);

  const res = await fetch(apiUrl, {
    method: REQUEST_METHODS.POST,
    headers: {
      Authorization: `Basic ${credentials}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(`Error submitting to pipeline: ${res.statusText}`);
  }

  const pipelineRes = await res.json();

  return [
    pipelineRes?.state,
    pipelineRes?.pipeline?.url,
    JSON.stringify(pipelineRes),
  ] as const;
};
