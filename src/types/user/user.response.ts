import { PaginatedResponse } from "../common";
import {
  CharacterType,
  ResponseItemType,
  UserDetailType,
  UserType,
} from "./user.type";

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface GetAllUsersResponse extends PaginatedResponse<UserType[]> {}

export interface UserDetailResponse {
  user: UserDetailType;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface getAllCharacterByUserIdResponse
  extends PaginatedResponse<CharacterType[]> {}
export interface BanAccountResponse {
  reason: string;
}
export interface GetAllItemsResponse {
  rows: ResponseItemType[];
  limit: number;
  total: number;
  offset: number;
}
