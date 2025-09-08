import { TableSearchParams } from "../common";
import { I18nTextType, ImagePathsType } from "./items.type";

export interface GetAllItemsParams extends TableSearchParams {
  categoryId?: string;
  tags?: string[];
}

export interface CharacterItemPayload {
  name: string;
  categoryId: string;
  tagIds: string[];
  image: ImagePathsType;
  i18n: I18nTextType;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface GetAllCategoriesParams extends TableSearchParams {}

export interface GetAllTagsByFilterParams {
  groupBy?: string;
}
