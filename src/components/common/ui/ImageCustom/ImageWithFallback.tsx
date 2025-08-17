"use client";

import { StaticImport } from "next/dist/shared/lib/get-img-props";
import { ImageProps } from "next/image";
import { useState } from "react";

import { ImageCustom } from ".";

interface ImageWithFallbackProps extends Omit<ImageProps, "src"> {
  src: string | StaticImport;
  fallbackSrc?: string;
}

export const ImageWithFallback = (props: ImageWithFallbackProps) => {
  const { src, fallbackSrc = "", ...rest } = props; // waiting fallback from design

  const [imgSrc, setImgSrc] = useState<string | StaticImport>(src);

  return (
    <ImageCustom
      src={imgSrc}
      onError={() => {
        if (imgSrc === fallbackSrc) return;
        setImgSrc(fallbackSrc);
      }}
      {...rest}
    />
  );
};
