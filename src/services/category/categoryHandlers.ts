import { ApiResponse } from "@/types/api";
import {
  GetAllCategoryParams,
  GetAllCategoryResponse,
} from "@/types/category/category.response";

import { categoryService } from "./categoryServices";

export const getAllCategory = async (
  params?: GetAllCategoryParams,
): Promise<ApiResponse<GetAllCategoryResponse>> => {
  const response = await categoryService.getAllCategory(params);

  return response.data;
};
