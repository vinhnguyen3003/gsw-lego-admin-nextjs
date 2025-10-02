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
  location?: string;
  label?: string;
  note?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  metadata?: Record<string, any>;
  city?: string;
}

export interface GetAllCharacterByUserIdParams extends TableSearchParams {
  userId: string;
}

export interface BanAccountPayLoad {
  userId: string;
  status: USER_STATUS;
  reason?: string;
}
