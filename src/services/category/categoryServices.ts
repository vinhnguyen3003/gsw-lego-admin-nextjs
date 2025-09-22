import { AxiosResponse } from "axios";

import { GetAllCategoryParams } from "@/types/category/category.response";

import axiosClient from "..";

export const categoryService = {
  getAllCategory: (params?: GetAllCategoryParams): Promise<AxiosResponse> =>
    axiosClient.get("/category", { params }),
};
