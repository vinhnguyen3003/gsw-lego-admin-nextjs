import { SearchParamsPayload } from "../common";
import { USER_STATUS } from "./user.type";

export interface GetAllUsersPayload extends SearchParamsPayload {
  status?: USER_STATUS;
}
