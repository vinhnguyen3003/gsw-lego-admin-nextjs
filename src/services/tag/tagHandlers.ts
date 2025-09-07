import { ApiResponse } from "@/types/api";
import { GetAllTagsParams } from "@/types/tags/tag.payload";
import { GetAllTagsResponse } from "@/types/tags/tag.response";

import { tagService } from "./tagServices";

export const getAllTags = async (
  params?: GetAllTagsParams,
): Promise<ApiResponse<GetAllTagsResponse>> => {
  const response = await tagService.getAllTags(params);

  return response.data;
};
