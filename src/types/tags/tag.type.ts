export interface TagMetadataType {
  i18n: {
    en: string;
    vi: string;
  };
}

export interface TagType {
  _id: string;
  name: string;
  categoryIds: string[];
  metadata: TagMetadataType;
}
