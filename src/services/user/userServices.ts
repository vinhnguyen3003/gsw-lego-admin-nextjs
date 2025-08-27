import { AxiosResponse } from "axios";

import { GetAllUsersPayload } from "@/types/user/user.payload";

import axiosClient from "..";

export const userService = {
  getAllUsers: (params?: GetAllUsersPayload): Promise<AxiosResponse> =>
    axiosClient.get("/users", { params }),
};
