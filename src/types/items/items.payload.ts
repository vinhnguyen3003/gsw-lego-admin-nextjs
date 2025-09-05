import { UserSearchParams } from "../common";

export interface GetAllItemsParams extends UserSearchParams {
  categoryId?: string;
  tags?: string[];
}
