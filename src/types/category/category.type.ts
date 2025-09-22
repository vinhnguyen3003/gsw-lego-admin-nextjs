export interface CategoryMetadataType {
  i18n: {
    en: string;
    vi: string;
  };
}

export interface CategoryType {
  _id: string;
  name: string;
  metadata: CategoryMetadataType;
}
