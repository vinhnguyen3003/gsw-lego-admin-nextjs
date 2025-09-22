import { ApiResponse } from "@/types/api";

import axiosClient from "..";

export interface TempUploadCredentialsResponseType {
  AccessKeyId: string;
  AccessKeySecret: string;
  Expiration: string;
  SecurityToken: string;
}

export const getSessionToken = async () => {
  const { data } = await axiosClient.get(`/uploads/session-token`);
  return data;
};

export const getTempUploadCredentials = async (
  // captchaToken: string,
  dataSessionToken: string,
): Promise<ApiResponse<TempUploadCredentialsResponseType>> => {
  const { data } = await axiosClient.get(`/uploads/temp-upload-credentials`, {
    headers: {
      "Content-Type": "application/json",
      "x-session-token": dataSessionToken,
      // "X-Captcha-Token": captchaToken,
    },
  });

  return data;
};
