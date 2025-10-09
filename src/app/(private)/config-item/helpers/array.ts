import { STATIC_ALI_OSS_DOMAIN } from "@/constants/common";

export const replaceImage = (array: string[]) => {
  return array.map((image: string) =>
    image.replace(`${STATIC_ALI_OSS_DOMAIN}/assets/images/build-your-figs`, ""),
  );
};

export const replaceImageEditing = (array: string[]) => {
  return array.map((image: string) =>
    image.replace(`images/build-your-figs`, ""),
  );
};

export const replaceImageFromFolderName = (
  array: string[],
  folderName: string,
) => {
  return array.map((image: string) => {
    const index = image.indexOf(`/${folderName}/`);
    return index !== -1 ? image.slice(index) : image;
  });
};
