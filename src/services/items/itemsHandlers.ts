import { ApiResponse } from "@/types/api";
import { GetAllItemsParams } from "@/types/items/items.payload";
import { GetAllItemsResponse } from "@/types/items/items.response";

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
