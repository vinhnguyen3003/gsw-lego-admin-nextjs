import { AxiosResponse } from "axios";

import {
  GetAllCharacterByUserIdParams,
  GetAllUsersParams,
  UserInfoPayLoad,
} from "@/types/user/user.payload";

import axiosClient from "..";

export const userService = {
  getAllUsers: (params?: GetAllUsersParams): Promise<AxiosResponse> =>
    axiosClient.get("/users", { params }),
  getUserDetail: (params: string): Promise<AxiosResponse> =>
    axiosClient.get(`/users/${params}/details`),
  updateUserInfo: (
    params: UserInfoPayLoad,
    userId: string,
  ): Promise<AxiosResponse> => axiosClient.put(`/users/${userId}`, params),
  getAllCharacterByUserId: (
    params: GetAllCharacterByUserIdParams,
  ): Promise<AxiosResponse> => axiosClient.get("/characters", { params }),
};
