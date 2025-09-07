/* eslint-disable @typescript-eslint/no-empty-object-type */
import { PaginatedResponse } from "../common";
import { TagType } from "./tag.type";

export interface GetAllTagsResponse extends PaginatedResponse<TagType[]> {}
