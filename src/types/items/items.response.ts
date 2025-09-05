import { ResponseItemType } from "./items.type";

export interface GetAllItemsResponse {
  rows: ResponseItemType[];
  limit: number;
  total: number;
  offset: number;
}
