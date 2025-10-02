/* eslint-disable no-unused-vars */
export enum USER_STATUS {
  ACTIVE = "active",
  INACTIVE = "inactive",
  SUSPENDED = "suspended",
}

export enum USER_LABEL {
  NEW = "new",
  VIP = "vip",
  LOYAL = "loyal",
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
  location?: string;
  label?: string;
  note?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  metadata?: Record<string, any>;
  city?: string;
}
export interface UserType {
  user: UserDetailType;
  totalCharacters: number;
  totalOrders: number;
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
