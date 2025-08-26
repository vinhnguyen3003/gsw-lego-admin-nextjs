import { AxiosResponse } from "axios";

import { IAllUsersProps } from "@/types/user/user.payload";

import axiosClient from "..";

export const userService = {
  getAllUsers: (value?: IAllUsersProps): Promise<AxiosResponse> =>
    axiosClient.get("/users", value ? { params: value } : undefined),
};
