import { AxiosResponse } from "axios";

import { LoginFormPayload } from "@/types/auth/auth.payload";

import axiosClient from "..";

export const authService = {
  signInWithCredentials: (formData: LoginFormPayload): Promise<AxiosResponse> =>
    axiosClient.post("/auth/login", formData),
  getProfile: (): Promise<AxiosResponse> => axiosClient.get("/auth/whoami"),
};
