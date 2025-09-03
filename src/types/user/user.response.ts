import { CharacterType, UserDetailType, UserType } from "./user.type";

export interface GetAllUsersResponse {
  rows: UserType[];
  limit: number;
  total: number;
  offset: number;
}

export interface UserDetailResponse {
  user: UserDetailType;
}
export interface getAllCharacterByUserIdResponse {
  rows: CharacterType[];
  limit: number;
  total: number;
  offset: number;
}
