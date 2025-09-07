export interface ImagePathsType {
  thumbnail: string;
  display: string;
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

export interface CategoryType {
  _id: string;
  name: string;
  metadata: MetadataType;
}

export interface TagType {
  _id: string;
  name: string;
  categoryIds?: string[];
  metadata: MetadataType;
}

export interface GetTagsGroupByCategoryType {
  categoryId: string;
  categoryName: string;
  tags: [
    {
      id: string;
      name: string;
      metadata: MetadataType;
    },
  ];
}
