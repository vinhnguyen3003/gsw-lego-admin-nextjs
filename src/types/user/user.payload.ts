import { TableSearchParams } from "../common";
import { USER_STATUS } from "./user.type";

export interface GetAllUsersParams extends TableSearchParams {
  status?: USER_STATUS;
}

export interface UserInfoPayLoad {
  lastName?: string;
  firstName?: string;
  birthdate?: string;
  country?: string;
}

export interface GetAllCharacterByUserIdParams extends UserSearchParams {
  userId: string;
}

export interface BanAccountPayLoad {
  userId: string;
  status: USER_STATUS;
  reason?: string;
}

export interface GetAllItemsParams extends UserSearchParams {
  categoryId?: string;
}
export interface GetAllItemsParams extends UserSearchParams {
  categoryId?: string;
  tags?: string[];
}
export interface GetAllItemsParams extends UserSearchParams {
  categoryId?: string;
  tags?: string[];
}
