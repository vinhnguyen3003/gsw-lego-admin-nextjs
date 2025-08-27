import { ApiResponse } from "@/types/api";
import { GetAllUsersParams } from "@/types/user/user.payload";
import { GetAllUsersResponse } from "@/types/user/user.response";

import { userService } from "./userServices";

export const getAllUsers = async (
  params?: GetAllUsersParams,
): Promise<ApiResponse<GetAllUsersResponse>> => {
  const response = await userService.getAllUsers(params);

  return response.data;
};
