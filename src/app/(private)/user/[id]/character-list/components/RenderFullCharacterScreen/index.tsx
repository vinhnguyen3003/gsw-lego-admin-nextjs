import { useState } from "react";

import { FullScreenImage } from "@/components/common/ui/ImageCustom/FullScreenImage";
import { ImageWithLoader } from "@/components/common/ui/ImageCustom/ImageWithLoader";
import { GetAllCategoryResponse } from "@/types/category/category.response";
import { CharacterType } from "@/types/user/user.type";

import { defaultCharacterImage } from "../../contants";
import { useImageBase64 } from "../../hooks/useImageBase64";

interface Props {
  characterItem: CharacterType;
  categoryList: GetAllCategoryResponse;
}

export const RenderFullCharacterScreen = (props: Props) => {
  const { categoryList, characterItem } = props;

  const [isOpenImage, setIsOpenImage] = useState(false);

  const { srcImage } = useImageBase64(characterItem, categoryList);

  return (
    <>
      <p
        className="cursor-pointer text-base font-semibold underline"
        onClick={() => setIsOpenImage(true)}
      >
        View image
      </p>
      {isOpenImage && (
        <FullScreenImage
          onClose={() => setIsOpenImage(false)}
          isOpen={isOpenImage}
          altImage="full character screen"
          imageCustom={
            <>
              {srcImage ? (
                <ImageWithLoader
                  alt="character"
                  src={srcImage}
                  width={1024}
                  height={1024}
                  className="h-auto w-full"
                />
              ) : (
                <ImageWithLoader
                  alt="character"
                  src={defaultCharacterImage}
                  width={1024}
                  height={1024}
                  className="h-auto w-full"
                />
              )}
            </>
          }
        />
      )}
    </>
  );
};
