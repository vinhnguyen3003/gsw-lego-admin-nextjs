import { XIcon } from "lucide-react";

import { cn } from "@/utils";
import imageLoader from "@/utils/image-loader";

import { AdaptiveImage } from "../ImageCustom/AdaptiveImage";

interface Props {
  previewImageList: string[];
  heightImage: number;
  widthImage: number;
  // eslint-disable-next-line no-unused-vars
  onClickRemove: (index: number) => void;
  sizeCloseIcon?: number;
  classNameIcon?: string;
  classNameWrapper?: string;
  isShowIcon?: boolean;
}

export const PreviewImageWithUpload = (props: Props) => {
  const {
    previewImageList,
    heightImage,
    widthImage,
    classNameIcon = "h-6 w-6",
    sizeCloseIcon = 24,
    classNameWrapper = "max-w-36 max-h-36 ",
    onClickRemove,
    isShowIcon = true,
  } = props;

  if (!previewImageList || previewImageList.length === 0) return <></>;

  return previewImageList.map((previewImage: string, index: number) => (
    <div
      className={cn("relative h-full w-full", classNameWrapper)}
      key={`${previewImage}-${index}`}
    >
      <AdaptiveImage
        src={previewImage}
        alt={`preview-image-${index}`}
        height={heightImage}
        width={widthImage}
        className="aspect-square h-auto w-full object-cover"
        loader={imageLoader}
      />

      {isShowIcon && (
        <div
          className={cn(
            "absolute -top-3 -right-3",
            "border-neutral500 rounded-full border-[1px] border-solid bg-white",
            "cursor-pointer",
            "flex items-center justify-center",
            classNameIcon,
          )}
          onClick={() => onClickRemove(index)}
        >
          <XIcon size={sizeCloseIcon} className="cursor-pointer" />
        </div>
      )}
    </div>
  ));
};
