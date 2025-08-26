import { IUsersProps } from "./user.type";

export interface IGetAllUserProps {
  rows: IUsersProps[];
  limit: number;
  total: number;
  offset: number;
}
