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

export interface ImagePathsType {
  thumbnail: string;
  display: string;
}

export interface ItemType {
  _id: string;
  image: ImagePathsType;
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

export interface I18nTextType {
  en: string;
  vi: string;
}

export interface MetadataType {
  i18n: I18nTextType;
}

export interface ResponseItemType {
  _id: string;
  image: ImagePathsType;
  name: string;
  categoryId: string;
  tagIds: string[];
  metadata: MetadataType;
}
