import { UserType } from "./user.type";

export interface GetAllUsersResponse {
  rows: UserType[];
  limit: number;
  total: number;
  offset: number;
}
