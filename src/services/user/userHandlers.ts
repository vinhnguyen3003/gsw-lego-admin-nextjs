import { ApiResponse } from "@/types/api";
import { putResponse } from "@/types/common";
import {
  BanAccountPayLoad,
  GetAllCharacterByUserIdParams,
  GetAllItemsParams,
  GetAllUsersParams,
  UserInfoPayLoad,
} from "@/types/user/user.payload";
import {
  BanAccountResponse,
  getAllCharacterByUserIdResponse,
  GetAllItemsResponse,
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
export const getAllCharacterByUserId = async (
  params: GetAllCharacterByUserIdParams,
): Promise<ApiResponse<getAllCharacterByUserIdResponse>> => {
  const response = await userService.getAllCharacterByUserId(params);

  return response.data;
};
export const banAccount = async (
  params: BanAccountPayLoad,
): Promise<ApiResponse<BanAccountResponse>> => {
  const response = await userService.banAccount(params);

  return response.data;
};

export const unbanAccount = async (
  params: BanAccountPayLoad,
): Promise<ApiResponse<null>> => {
  const response = await userService.unbanAccount(params);

  return response.data;
};

export const getAllItems = async (
  params?: GetAllItemsParams,
): Promise<ApiResponse<GetAllItemsResponse>> => {
  const response = await userService.getAllItems(params);

  return response.data;
};
