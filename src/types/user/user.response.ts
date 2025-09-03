import { PaginatedResponse } from "../common";
import { CharacterType, UserDetailType, UserType } from "./user.type";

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

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface UnbanAccountResponse {}
