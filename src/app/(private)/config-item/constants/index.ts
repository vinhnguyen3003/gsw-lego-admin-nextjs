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
