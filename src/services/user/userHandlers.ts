import { ApiResponse } from "@/types/api";
import { GetAllUsersPayload } from "@/types/user/user.payload";
import { GetAllUsersResponse } from "@/types/user/user.response";

import { userService } from "./userServices";

export const getAllUsers = async (
  params?: GetAllUsersPayload,
): Promise<ApiResponse<GetAllUsersResponse>> => {
  const response = await userService.getAllUsers(params);

  return response.data;
};
