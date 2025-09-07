import { TableSearchParams } from "../common";
import { ImagePathsType } from "./items.type";

export interface GetAllItemsParams extends TableSearchParams {
  categoryId?: string;
  tags?: string[];
}

export interface UpdateItemPayload {
  name: string;
  categoryId: string;
  tagIds: string[];
  image?: ImagePathsType;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface GetAllCategoriesParams extends TableSearchParams {}

export interface GetAllTagsByFilterParams {
  groupBy?: string;
}
