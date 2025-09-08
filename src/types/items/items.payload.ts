import { TableSearchParams } from "../common";

export interface GetAllItemsParams extends TableSearchParams {
  categoryId?: string;
  tags?: string[];
}
