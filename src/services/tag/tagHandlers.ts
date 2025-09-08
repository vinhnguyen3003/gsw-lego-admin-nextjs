import { ApiResponse } from "@/types/api";
import { CreateTagPayload, GetAllTagsParams } from "@/types/tags/tag.payload";
import { GetAllTagsResponse } from "@/types/tags/tag.response";
import { TagType } from "@/types/tags/tag.type";

import { tagService } from "./tagServices";

export const getAllTags = async (
  params?: GetAllTagsParams,
): Promise<ApiResponse<GetAllTagsResponse>> => {
  const response = await tagService.getAllTags(params);

  return response.data;
};

export const getTagDetail = async (
  tagId: string,
): Promise<ApiResponse<TagType>> => {
  const response = await tagService.getTagDetail(tagId);

  return response.data;
};

export const createTag = async (
  createData: CreateTagPayload,
): Promise<ApiResponse<null>> => {
  const response = await tagService.createTag(createData);

  return response.data;
};

export const deleteTag = async (tagId: string): Promise<ApiResponse<null>> => {
  const response = await tagService.deleteTag(tagId);

  return response.data;
};

export const updateTag = async (
  tagId: string,
  updateData: CreateTagPayload,
): Promise<ApiResponse<null>> => {
  const response = await tagService.updateTag(tagId, updateData);

  return response.data;
};
