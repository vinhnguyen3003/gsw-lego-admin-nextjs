import { AxiosResponse } from "axios";

import { GetAllItemsParams } from "@/types/items/items.payload";

import axiosClient from "..";

export const itemsSerVices = {
  getAllItems: (params?: GetAllItemsParams): Promise<AxiosResponse> =>
    axiosClient.get("/items", { params }),
  deleteItemById: (params: string): Promise<AxiosResponse> =>
    axiosClient.delete(`/items/${params}`),
};
