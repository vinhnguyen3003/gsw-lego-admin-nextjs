import { PaginatedResponse } from "../common";
import { CategoryType, ResponseItemType } from "./items.type";

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface GetAllItemsResponse
  extends PaginatedResponse<ResponseItemType[]> {}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface GetAllCategoriesResponse
  extends PaginatedResponse<CategoryType[]> {}
