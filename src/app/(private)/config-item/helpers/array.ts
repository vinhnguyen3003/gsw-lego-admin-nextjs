import { STATIC_ALI_OSS_DOMAIN } from "@/constants/common";

export const replaceImage = (array: string[]) => {
  return array.map((image: string) =>
    image.replace(`${STATIC_ALI_OSS_DOMAIN}/assets/images/build-your-figs`, ""),
  );
};
