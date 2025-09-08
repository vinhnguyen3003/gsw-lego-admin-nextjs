import { ApiResponse } from "@/types/api";
import {
  CharacterItemPayload,
  GetAllCategoriesParams,
  GetAllItemsParams,
} from "@/types/items/items.payload";
import {
  GetAllCategoriesResponse,
  GetAllItemsResponse,
} from "@/types/items/items.response";
import { ResponseItemType } from "@/types/items/items.type";

import { itemsSerVices } from "./itemsServices";

export const getAllItems = async (
  params?: GetAllItemsParams,
): Promise<ApiResponse<GetAllItemsResponse>> => {
  const response = await itemsSerVices.getAllItems(params);

  return response.data;
};

export const deleteItemById = async (
  params: string,
): Promise<ApiResponse<null>> => {
  const response = await itemsSerVices.deleteItemById(params);

  return response.data;
};

export const getItemById = async (
  params: string,
): Promise<ApiResponse<ResponseItemType>> => {
  const response = await itemsSerVices.getItemById(params);

  return response.data;
};

export const updateItemById = async (
  itemId: string,
  payload: CharacterItemPayload,
): Promise<ApiResponse<null>> => {
  const response = await itemsSerVices.updateItemById(itemId, payload);

  return response.data;
};

export const createItem = async (
  payload: CharacterItemPayload,
): Promise<ApiResponse<null>> => {
  const response = await itemsSerVices.createItem(payload);

  return response.data;
};

export const getAllCategories = async (
  params?: GetAllCategoriesParams,
): Promise<ApiResponse<GetAllCategoriesResponse>> => {
  const response = await itemsSerVices.getAllCategories(params);

  return response.data;
};
