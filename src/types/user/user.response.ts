import { UserTableResponse } from "../common";
import { CharacterType, UserDetailType, UserType } from "./user.type";

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface GetAllUsersResponse extends UserTableResponse<UserType[]> {}

export interface UserDetailResponse {
  user: UserDetailType;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface getAllCharacterByUserIdResponse
  extends UserTableResponse<CharacterType[]> {}
