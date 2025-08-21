import { ImageIcon } from "lucide-react";
import { ChangeEvent, RefObject } from "react";

import { InputFileCustom } from ".";

interface Props {
  ref: RefObject<HTMLInputElement | null>;
  // eslint-disable-next-line no-unused-vars
  onChangeFileInput: (e: ChangeEvent<HTMLInputElement>) => void;
  handleActionImage: () => void;
}

export const PodbrickInputFile = (props: Props) => {
  const { ref, handleActionImage, onChangeFileInput } = props;
  return (
    <InputFileCustom
      ref={ref}
      showImage={<ImageIcon onClick={handleActionImage} />}
      onChangeFileInput={onChangeFileInput}
    />
  );
};
