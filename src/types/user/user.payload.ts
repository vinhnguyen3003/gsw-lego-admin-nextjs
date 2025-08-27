import { UserSearchParams } from "../common";
import { USER_STATUS } from "./user.type";

export interface GetAllUsersPayload extends UserSearchParams {
  status?: USER_STATUS;
}
