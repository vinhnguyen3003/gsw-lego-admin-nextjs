import { ResponseItemType } from "../items/items.type";

/* eslint-disable no-unused-vars */
export enum USER_STATUS {
  ACTIVE = "active",
  INACTIVE = "inactive",
  SUSPENDED = "suspended",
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

export interface MetadataType {
  skinId: string;
  headId: string;
  legsId: string;
  hatAndHairId: string;
  bodyId: string;
  extraAccessoryId: string;
}

export interface ImageType {
  thumbnail: string;
  display: string;
}

export interface ItemType {
  _id: string;
  image: ImageType;
  name: string;
  categoryId: string;
  metadata: MetadataType;
}
export interface CharacterType {
  _id: string;
  name: string;
  userId: string;
  metadata: MetadataType;
  createdAt: string;
  updatedAt: string;
  items: ItemType[];
}
