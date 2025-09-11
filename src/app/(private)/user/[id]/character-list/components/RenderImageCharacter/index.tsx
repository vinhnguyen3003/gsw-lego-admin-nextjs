import { ImageWithLoader } from "@/components/common/ui/ImageCustom/ImageWithLoader";
import { GetAllCategoryResponse } from "@/types/category/category.response";
import { CharacterType } from "@/types/user/user.type";

import { defaultCharacterImage } from "../../contants";
import { useImageBase64 } from "../../hooks/useImageBase64";

interface Props {
  characterItem: CharacterType;
  categoryList: GetAllCategoryResponse;
}

export const RenderImageCharacter = (props: Props) => {
  const { characterItem, categoryList } = props;

  const { srcImage } = useImageBase64(characterItem, categoryList);

  return (
    <div className="flex justify-center">
      <div className="max-h-20 max-w-20">
        {srcImage ? (
          <ImageWithLoader
            alt="character"
            src={srcImage}
            height={80}
            width={80}
            className="aspect-square h-auto w-full object-cover"
          />
        ) : (
          <ImageWithLoader
            alt="character"
            src={defaultCharacterImage}
            height={80}
            width={80}
            className="aspect-square h-auto w-full object-contain"
          />
        )}
      </div>
    </div>
  );
};
