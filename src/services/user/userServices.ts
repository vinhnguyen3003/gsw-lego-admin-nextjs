import { AxiosResponse } from "axios";

import { GetAllUsersParams } from "@/types/user/user.payload";

import axiosClient from "..";

export const userService = {
  getAllUsers: (params?: GetAllUsersParams): Promise<AxiosResponse> =>
    axiosClient.get("/users", { params }),
  getUserDetail: (params: string): Promise<AxiosResponse> =>
    axiosClient.get(`/users/${params}/details`),
};
