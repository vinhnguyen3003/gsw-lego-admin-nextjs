import { ApiResponse } from "@/types/api";
import { LoginFormPayload } from "@/types/auth/auth.payload";
import { AuthResponse } from "@/types/auth/auth.response";
import { SystemUserType } from "@/types/auth/auth.type";

import { authService } from "./authService";

export const signInWithCredentialHandlers = async (
  data: LoginFormPayload,
): Promise<ApiResponse<AuthResponse>> => {
  const response = await authService.signInWithCredentials(data);

  return response.data;
};

export const getProfile = async (): Promise<ApiResponse<SystemUserType>> => {
  const response = await authService.getProfile();

  return response.data;
};
