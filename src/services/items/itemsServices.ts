import { AxiosResponse } from "axios";

import {
  CharacterItemPayload,
  GetAllCategoriesParams,
  GetAllItemsParams,
} from "@/types/items/items.payload";

import axiosClient from "..";

export const itemsSerVices = {
  getAllItems: (params?: GetAllItemsParams): Promise<AxiosResponse> =>
    axiosClient.get("/items", {
      params: {
        ...params,
        sort: "-createdAt",
      },
    }),
  getItemById: (itemId: string): Promise<AxiosResponse> =>
    axiosClient.get(`/items/${itemId}/details`),
  deleteItemById: (params: string): Promise<AxiosResponse> =>
    axiosClient.delete(`/items/${params}`),
  updateItemById: (
    itemId: string,
    payload: CharacterItemPayload,
  ): Promise<AxiosResponse> => axiosClient.put(`/items/${itemId}`, payload),
  createItem: (payload: CharacterItemPayload): Promise<AxiosResponse> =>
    axiosClient.post("/items", payload),
  getAllCategories: (params?: GetAllCategoriesParams): Promise<AxiosResponse> =>
    axiosClient.get("/category", { params }),
};
