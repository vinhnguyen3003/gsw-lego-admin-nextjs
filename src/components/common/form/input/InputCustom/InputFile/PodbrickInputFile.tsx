import { ImageIcon } from "lucide-react";
import { ChangeEvent, ReactNode, RefObject } from "react";

import { InputFileCustom } from ".";

interface Props {
  ref: RefObject<HTMLInputElement | null>;
  // eslint-disable-next-line no-unused-vars
  onChangeFileInput: (e: ChangeEvent<HTMLInputElement>) => void;
  handleActionImage: () => void;
  showImage?: ReactNode;
}

export const PodbrickInputFile = (props: Props) => {
  const { ref, handleActionImage, onChangeFileInput, showImage } = props;
  return (
    <InputFileCustom
      ref={ref}
      showImage={
        showImage ? showImage : <ImageIcon onClick={handleActionImage} />
      }
      onChangeFileInput={onChangeFileInput}
    />
  );
};
