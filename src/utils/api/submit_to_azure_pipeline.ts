import { REQUEST_METHODS } from "@/constants/common/enums/request_methods";
import { azureApiRequest } from "@/app/lib/api/azure_client";

export interface SubmitToPipelineTemplateParamsExceptConfig {
  originProduct: string;
  productCode: string;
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
  const wrappedJsonString = `${JSON.stringify(decodedChangedOrderData).slice(1, -1)}`;

  const payload = {
    resources: {
      repositories: {
        self: {
          refName: paxTag,
        },
      },
    },
    templateParameters: {
      config: wrappedJsonString,
      ...templateParameters,
    },
  };

  const res = await azureApiRequest(
    REQUEST_METHODS.POST,
    process.env.AZURE_PIPELINE_URL!,
    {
      body: JSON.stringify(payload),
      headers: {
        "Content-Type": "application/json",
      },
    },
    "There was an error while submitting to pipeline! Please try after sometime, or contact administrator.",
  );

  const pipelineRes = await res.json();

  return [
    pipelineRes?.state,
    pipelineRes?._links?.web?.href,
    JSON.stringify(pipelineRes),
  ] as const;
};
