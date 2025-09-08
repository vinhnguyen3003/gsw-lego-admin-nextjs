import { AxiosResponse } from "axios";

import {
  CreateTagPayload,
  GetAllTagsParams,
  UpdateTagPayload,
} from "@/types/tags/tag.payload";

import axiosClient from "..";

export const tagService = {
  getAllTags: (params?: GetAllTagsParams): Promise<AxiosResponse> =>
    axiosClient.get("/tags", {
      params: {
        ...params,
        sort: "-createdAt",
      },
    }),
  getTagDetail: (tagId: string) => axiosClient.get(`/tags/${tagId}/details`),
  createTag: (createData: CreateTagPayload): Promise<AxiosResponse> =>
    axiosClient.post(`/tags`, createData),
  deleteTag: (tagId: string) => axiosClient.delete(`/tags/${tagId}`),
  updateTag: (tagId: string, updateData: UpdateTagPayload) =>
    axiosClient.put(`/tags/${tagId}`, updateData),
};
