import { AxiosResponse } from "axios";

import { GetAllUsersPayload } from "@/types/user/user.payload";

import axiosClient from "..";

export const userService = {
  getAllUsers: (value?: GetAllUsersPayload): Promise<AxiosResponse> =>
    axiosClient.get("/users", value ? { params: value } : undefined),
};
