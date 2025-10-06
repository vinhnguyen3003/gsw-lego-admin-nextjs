import { STATIC_IMAGE_URL } from "@/utils/common";

import { CharacterPartImagesType, DEFAULT_CHARACTER_IMAGE } from "../contants";

export const mergeImagesToBase64 = async (parts: string[]) => {
  const images = await Promise.all(
    parts.map(
      (part) =>
        new Promise<HTMLImageElement>((response, reject) => {
          if (!part) return response;
          const img = new Image();
          img.crossOrigin = "anonymous";
          img.src = part;
          img.onload = () => response(img);
          img.onerror = reject;
        }),
    ),
  );

  const baseImg = images.find(Boolean);
  if (!baseImg) return null;

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  canvas.width = baseImg.naturalWidth;
  canvas.height = baseImg.naturalHeight;

  for (const img of images) {
    if (!img) continue;
    ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
  }

  return canvas.toDataURL("image/png");
};

const defaultValue = (part: string) => {
  return `${STATIC_IMAGE_URL}/images/build-your-figs${part}?w=${500}&q=${80}`;
};

export const buildCharacterImages = (
  characterParts: CharacterPartImagesType,
) => {
  const { bodies, extra_accessories, hats_and_hair, heads, legs } =
    characterParts;

  const parts: string[] = [];

  parts.push(defaultValue(legs || DEFAULT_CHARACTER_IMAGE.legs));

  parts.push(defaultValue(bodies || DEFAULT_CHARACTER_IMAGE.bodies));

  parts.push(defaultValue(heads || DEFAULT_CHARACTER_IMAGE.heads));

  if (extra_accessories) {
    parts.push(defaultValue(extra_accessories));
  }

  if (hats_and_hair) {
    parts.push(defaultValue(hats_and_hair));
  }

  return parts;
};
