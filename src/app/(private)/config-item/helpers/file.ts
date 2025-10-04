import { handleAliUpload } from "@/helpers/ali-oss";

import { FIELD_CHARACTER_ALI_UPLOAD, NAME_CHARACTER_IMAGE } from "../constants";

export const uploadCharacterImages = async (
  thumbnailFile: File[],
  displayFile: File[],
  categoryName: string,
) => {
  const [thumbnailRes, displayRes] = await Promise.all([
    handleAliUpload(
      thumbnailFile,
      FIELD_CHARACTER_ALI_UPLOAD,
      NAME_CHARACTER_IMAGE,
      categoryName,
    ),
    handleAliUpload(
      displayFile,
      FIELD_CHARACTER_ALI_UPLOAD,
      NAME_CHARACTER_IMAGE,
      categoryName,
    ),
  ]);

  return {
    thumbnailImageList:
      (thumbnailRes?.map((item) => item.url) as string[]) ?? [],
    displayImageList: (displayRes?.map((item) => item.url) as string[]) ?? [],
  };
};
