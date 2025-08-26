import { USER_STATUS } from "./user.type";

export interface IAllUsersProps {
  limit?: number;
  total?: number;
  offset?: number;
  fromDate?: string;
  toDate?: string;
  status?: USER_STATUS;
  keyword?: string;
}
