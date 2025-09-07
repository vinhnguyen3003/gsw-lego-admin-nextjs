/* eslint-disable @typescript-eslint/no-empty-object-type */
import { PaginatedResponse, UserSearchParams } from "../common";
import { CategoryType } from "./category.type";

export interface GetAllCategoryParams extends UserSearchParams {}

export interface GetAllCategoryResponse
  extends PaginatedResponse<CategoryType[]> {}
