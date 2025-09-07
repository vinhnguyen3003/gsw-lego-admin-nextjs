import { ApiResponse } from "@/types/api";
import { CreateTagPayload, GetAllTagsParams } from "@/types/tags/tag.payload";
import { GetAllTagsResponse } from "@/types/tags/tag.response";

import { tagService } from "./tagServices";

export const getAllTags = async (
  params?: GetAllTagsParams,
): Promise<ApiResponse<GetAllTagsResponse>> => {
  const response = await tagService.getAllTags(params);

  return response.data;
};

export const createTag = async (
  createData: CreateTagPayload,
): Promise<ApiResponse<null>> => {
  const response = await tagService.createTag(createData);

  return response.data;
};
