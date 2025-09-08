import React from "react";

import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { AdaptiveImage } from "@/components/common/ui/ImageCustom/AdaptiveImage";
import { ImageWithLoader } from "@/components/common/ui/ImageCustom/ImageWithLoader";
import { cn } from "@/utils";
import imageLoader from "@/utils/image-loader";

export interface ThumbnailProductProps {
  imageUrl: string;
  imageAlt: string;
  title: string;
  description?: string;
  heightImage?: number;
  widthImage?: number;
  classNameImageWrapper?: string;
  classNameImage?: string;
}

const ThumbnailProduct = (props: ThumbnailProductProps) => {
  const {
    imageUrl,
    imageAlt,
    title,
    description,
    heightImage = 140,
    widthImage = 140,
    classNameImageWrapper,
    classNameImage,
  } = props;

  return (
    <FlexLayout direction="column" gap="gap-4">
      <div className={cn("h-full w-full", classNameImageWrapper)}>
        <ImageWithLoader
          src={imageUrl}
          alt={imageAlt}
          width={140}
          height={140}
          className={cn(
            "bg-neutral-white h-auto w-full rounded-xl p-7",
            classNameImage,
          )}
          loader={imageLoader}
        />
      </div>

      <FlexLayout direction="column">
        <h3>{title}</h3>

        {description && <h4>{description}</h4>}
      </FlexLayout>
    </FlexLayout>
  );
};

export default ThumbnailProduct;
