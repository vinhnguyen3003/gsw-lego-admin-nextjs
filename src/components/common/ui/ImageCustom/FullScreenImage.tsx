import { ReactNode } from "react";

import { ModalCustom } from "../Modal/ModalCustom";
import { AdaptiveImage } from "./AdaptiveImage";

interface Props {
  onClose: () => void;
  srcImage?: string;
  isOpen: boolean;
  altImage: string;
  imageCustom?: ReactNode;
}

export const FullScreenImage = (props: Props) => {
  const { onClose, srcImage = "", isOpen, altImage, imageCustom } = props;
  return (
    <ModalCustom
      isOpen={isOpen}
      onClose={onClose}
      classNameContent="!z-[2048] w-auto max-w-full bg-transparent p-0 shadow-none"
      renderBody={
        <>
          {imageCustom ? (
            imageCustom
          ) : (
            <AdaptiveImage
              src={srcImage}
              alt={altImage}
              width={1024}
              height={1024}
              className="h-auto w-full"
            />
          )}
        </>
      }
    />
  );
};
