export enum USER_STATUS {
  ACTIVE = "active",
  INACTIVE = "inactive",
}

export interface UserType {
  user: {
    id: string;
    username: string;
    lastName?: string;
    firstName?: string;
    email: string;
    status: USER_STATUS;
  };
  totalCharacters: number;
}
