import { ApiResponse } from "@/types/api";
import {
  CharacterItemPayload,
  GetAllCategoriesParams,
  GetAllItemsParams,
  GetAllTagsByFilterParams,
} from "@/types/items/items.payload";
import {
  GetAllCategoriesResponse,
  GetAllItemsResponse,
} from "@/types/items/items.response";
import {
  GetTagsByFilterType,
  ResponseItemType,
} from "@/types/items/items.type";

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
  params: CharacterItemPayload,
): Promise<ApiResponse<null>> => {
  const response = await itemsSerVices.updateItemById(itemId, params);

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

export const getAllTagsByfilter = async (
  params?: GetAllTagsByFilterParams,
): Promise<ApiResponse<GetTagsByFilterType[]>> => {
  const response = await itemsSerVices.getAllTagsByfilter(params);

  return response.data;
};
