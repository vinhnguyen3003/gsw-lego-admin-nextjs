import { UserDetailType, UserType } from "./user.type";

export interface GetAllUsersResponse {
  rows: UserType[];
  limit: number;
  total: number;
  offset: number;
}

export interface UserDetailResponse {
  user: UserDetailType;
}
