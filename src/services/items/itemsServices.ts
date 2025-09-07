import { AxiosResponse } from "axios";

import {
  GetAllCategoriesParams,
  GetAllItemsParams,
  GetAllTagsByFilterParams,
  UpdateItemPayload,
} from "@/types/items/items.payload";

import axiosClient from "..";

export const itemsSerVices = {
  getAllItems: (params?: GetAllItemsParams): Promise<AxiosResponse> =>
    axiosClient.get("/items", { params }),
  getItemById: (params: string): Promise<AxiosResponse> =>
    axiosClient.get(`/items/${params}/details`),
  deleteItemById: (params: string): Promise<AxiosResponse> =>
    axiosClient.delete(`/items/${params}`),
  updateItemById: (
    itemId: string,
    params: UpdateItemPayload,
  ): Promise<AxiosResponse> => axiosClient.put(`/items/${itemId}`, { params }),
  createItem: (params: UpdateItemPayload): Promise<AxiosResponse> =>
    axiosClient.post("/items", { params }),
  getAllCategories: (params?: GetAllCategoriesParams): Promise<AxiosResponse> =>
    axiosClient.get("/category", { params }),
  getAllTagsByfilter: (
    params?: GetAllTagsByFilterParams,
  ): Promise<AxiosResponse> => axiosClient.get("/tags", { params }),
  getTagsGroupByCategory: (): Promise<AxiosResponse> =>
    axiosClient.get("/items/tags/grouped-by-category"),
};
