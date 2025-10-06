import { useEffect, useState } from "react";

import { GetAllCategoryResponse } from "@/types/category/category.response";
import { CharacterType } from "@/types/user/user.type";

import { handleBase64 } from "../helpers/image";

export const useImageBase64 = (
  characterItem: CharacterType,
  categoryList: GetAllCategoryResponse,
) => {
  const [srcImage, setSrcImage] = useState<string>("");

  useEffect(() => {
    if (
      !characterItem ||
      !characterItem.items ||
      characterItem.items.length === 0
    )
      return;
    if (categoryList.rows.length === 0) return;

    const fetchBase64 = async () => {
      const response = await handleBase64(categoryList, characterItem.items);

      if (!response) return;

      setSrcImage(response);
    };

    fetchBase64();
  }, [categoryList.rows.length, characterItem, categoryList]);

  return { srcImage };
};
