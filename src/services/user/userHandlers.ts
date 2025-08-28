import { ApiResponse } from "@/types/api";
import { GetAllUsersParams, UserInfoPayLoad } from "@/types/user/user.payload";
import {
  GetAllUsersResponse,
  UserDetailResponse,
} from "@/types/user/user.response";

import { userService } from "./userServices";

export const getAllUsers = async (
  params?: GetAllUsersParams,
): Promise<ApiResponse<GetAllUsersResponse>> => {
  const response = await userService.getAllUsers(params);

  return response.data;
};

export const getUserDetail = async (
  params: string,
): Promise<ApiResponse<UserDetailResponse>> => {
  const response = await userService.getUserDetail(params);

  return response.data;
};

export const putUserInfo = async (
  userId: string,
  params: UserInfoPayLoad,
): Promise<ApiResponse<Record<string, never>>> => {
  const response = await userService.putUserInfo(params, userId);

  return response.data;
};
