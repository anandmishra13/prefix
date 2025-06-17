import { tactonApiRequest } from "@/app/lib/tacton_client";
import { REQUEST_METHODS } from "@/constants/common/enums/request_methods";

export const getTactonAccessToken = async () => {
  try {
    const res = await tactonApiRequest(
      REQUEST_METHODS.POST,
      `${process.env.TACTON_BASE_URL}/oauth2/token`,
      {
        body: getFormData().toString(),
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        authRequired: false,
      },
    );

    const parsedJSON = await res.json();

    return parsedJSON.access_token;
  } catch (error) {
    console.error(error);
    //todo: if tacton is down or think of different scenarios
  }
};

const getFormData = () => {
  return new URLSearchParams({
    grant_type: process.env.TACTON_GRANT_TYPE!,
    client_id: process.env.TACTON_CLIENT_ID!,
    client_secret: process.env.TACTON_CLIENT_SECRET!,
    refresh_token: process.env.TACTON_REFRESH_TOKEN!,
  });
};
