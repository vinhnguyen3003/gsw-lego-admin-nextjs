import { AxiosResponse } from "axios";

import axiosClient from "..";

export const cloudServices = {
  getSessionToken: (): Promise<AxiosResponse> =>
    axiosClient.get("/uploads/session-token"),
  getTempUploadCredentials: (params: string): Promise<AxiosResponse> =>
    axiosClient.get("/uploads/temp-upload-credentials", { params }),
};
