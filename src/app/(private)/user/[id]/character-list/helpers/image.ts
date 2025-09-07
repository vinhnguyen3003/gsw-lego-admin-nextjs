import { GetAllCategoryResponse } from "@/types/category/category.response";
import { ItemType } from "@/types/user/user.type";

import { resultDisplayImageByItems } from "./array";
import { buildCharacterImages, mergeImagesToBase64 } from "./convertImage";

export const handleBase64 = async (
  categoryList: GetAllCategoryResponse,
  items: ItemType[],
) => {
  const resultImage = resultDisplayImageByItems(categoryList, items);

  const {
    bodies = "",
    extra_accessories = "",
    hats_and_hair = "",
    heads = "",
    legs = "",
  } = resultImage;

  const partsToMerge = buildCharacterImages({
    hats_and_hair,
    heads,
    bodies,
    legs,
    extra_accessories,
  });

  const base64 = await mergeImagesToBase64(partsToMerge);

  if (!base64) return;

  return base64;
};
