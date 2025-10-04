import { ResponseItemType } from "@/types/items/items.type";

export const defaultCharacterPartDetail: ResponseItemType = {
  _id: "",
  categoryId: "",
  image: {
    display: "",
    thumbnail: "",
  },
  metadata: {
    i18n: {
      en: "",
      vi: "",
    },
  },
  name: "",
  tagIds: [],
};

export const FIELD_CHARACTER_ALI_UPLOAD = "characterPartImage";
export const NAME_CHARACTER_IMAGE = "character-part-image";
