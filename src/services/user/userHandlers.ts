import { ApiResponse } from "@/types/api";
import { putResponse } from "@/types/common";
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

export const updateUserInfo = async (
  userId: string,
  params: UserInfoPayLoad,
): Promise<ApiResponse<putResponse>> => {
  const response = await userService.updateUserInfo(params, userId);

  return response.data;
};
