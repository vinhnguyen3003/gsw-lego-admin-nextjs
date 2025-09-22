/* eslint-disable @typescript-eslint/no-empty-object-type */
import { PaginatedResponse, TableSearchParams } from "../common";
import { CategoryType } from "./category.type";

export interface GetAllCategoryParams extends TableSearchParams {}

export interface GetAllCategoryResponse
  extends PaginatedResponse<CategoryType[]> {}
