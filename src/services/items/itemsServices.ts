import { AxiosResponse } from "axios";

import {
  CharacterItemPayload,
  GetAllCategoriesParams,
  GetAllItemsParams,
  GetAllTagsByFilterParams,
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
  getItemById: (params: string): Promise<AxiosResponse> =>
    axiosClient.get(`/items/${params}/details`),
  deleteItemById: (params: string): Promise<AxiosResponse> =>
    axiosClient.delete(`/items/${params}`),
  updateItemById: (
    itemId: string,
    params: CharacterItemPayload,
  ): Promise<AxiosResponse> => axiosClient.put(`/items/${itemId}`, params),
  createItem: (payload: CharacterItemPayload): Promise<AxiosResponse> =>
    axiosClient.post("/items", payload),
  getAllCategories: (params?: GetAllCategoriesParams): Promise<AxiosResponse> =>
    axiosClient.get("/category", { params }),
  getAllTagsByfilter: (
    params?: GetAllTagsByFilterParams,
  ): Promise<AxiosResponse> => axiosClient.get("/tags", { params }),
};
