import { Plus } from "lucide-react";
import React, { ChangeEvent, RefObject } from "react";

import { PodbrickInputFile } from "@/components/common/form/input/InputCustom/InputFile/PodbrickInputFile";
import { PreviewImageWithUpload } from "@/components/common/ui/PreviewImageWithUpload";

interface InputImageZoneProps {
  handleActionImage: () => void;
  // eslint-disable-next-line no-unused-vars
  onChangeFileInput: (e: ChangeEvent<HTMLInputElement>) => void;
  imageRef: RefObject<HTMLInputElement | null>;
  preview: string[];
  // eslint-disable-next-line no-unused-vars
  onRemoveImage: (index: number) => void;
}

const InputImageZone = ({
  handleActionImage,
  onChangeFileInput,
  onRemoveImage,
  imageRef,
  preview,
}: InputImageZoneProps) => {
  return (
    <PodbrickInputFile
      handleActionImage={handleActionImage}
      onChangeFileInput={onChangeFileInput}
      ref={imageRef}
      showImage={
        <div
          className="border-primary-500 bg-primary-100 hover:bg-primary-200 flex h-40 w-full cursor-pointer items-center justify-center rounded-lg border-2 border-dashed transition-colors"
          onClick={handleActionImage}
        >
          {preview && preview.length > 0 ? (
            <div className="flex items-center justify-center">
              <PreviewImageWithUpload
                heightImage={140}
                widthImage={140}
                onClickRemove={onRemoveImage}
                previewImageList={preview}
                isShowIcon={false}
                classNameWrapper="max-w-36 max-h-36"
              />
            </div>
          ) : (
            <div className="bg-primary-500 flex h-10 w-10 items-center justify-center rounded-full">
              <Plus className="text-black" />
            </div>
          )}
        </div>
      }
    />
  );
};

export default InputImageZone;
