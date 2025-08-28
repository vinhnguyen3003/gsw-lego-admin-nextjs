/* eslint-disable no-unused-vars */
export enum USER_STATUS {
  ACTIVE = "active",
  INACTIVE = "inactive",
}

export interface UserDetailType {
  id: string;
  username: string;
  lastName?: string;
  firstName?: string;
  email: string;
  status: USER_STATUS;
  birthdate?: string;
  country?: string;
}
export interface UserType {
  user: UserDetailType;
  totalCharacters: number;
}
