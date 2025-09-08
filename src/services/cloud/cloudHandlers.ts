import { ApiResponse } from "@/types/api";
import { TempUploadCredentialsResponse } from "@/types/cloud/cloud.response";

import { cloudServices } from "./cloudServices";

export const getSessionToken = async (): Promise<ApiResponse<string>> => {
  const response = await cloudServices.getSessionToken();

  return response.data;
};

export const getTempUploadCredentials = async (
  params: string,
): Promise<ApiResponse<TempUploadCredentialsResponse>> => {
  const response = await cloudServices.getTempUploadCredentials(params);

  return response.data;
};
