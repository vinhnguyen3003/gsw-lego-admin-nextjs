import { ApiResponse } from "@/types/api";
import { IAllUsersProps } from "@/types/user/user.payload";
import { IGetAllUserProps } from "@/types/user/user.response";

import { userService } from "./userServices";

export const getAllUsers = async (
  data?: IAllUsersProps,
): Promise<ApiResponse<IGetAllUserProps>> => {
  const response = data
    ? await userService.getAllUsers(data)
    : await userService.getAllUsers();

  return response.data;
};
