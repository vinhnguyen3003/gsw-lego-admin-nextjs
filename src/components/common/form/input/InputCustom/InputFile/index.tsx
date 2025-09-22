import { ChangeEvent, ComponentProps, ReactNode, RefObject } from "react";

import { Input } from "@/components/ui/Input";
import { cn } from "@/utils";

interface InputFileProps extends ComponentProps<"input"> {
  multiple?: boolean;
  ref: RefObject<HTMLInputElement | null>;
  // eslint-disable-next-line no-unused-vars
  onChangeFileInput: (e: ChangeEvent<HTMLInputElement>) => void;
}

export const InputFile = (props: InputFileProps) => {
  const { multiple = false, ref, onChangeFileInput, ...rest } = props;

  return (
    <Input
      type="file"
      multiple={multiple}
      ref={ref}
      className="hidden"
      onChange={onChangeFileInput}
      {...rest}
    />
  );
};

interface InputFileCustomProps extends InputFileProps {
  showImage: ReactNode;
  classNameWrapper?: string;
}

export const InputFileCustom = (props: InputFileCustomProps) => {
  const { showImage, classNameWrapper, ...rest } = props;

  return (
    <div className={cn(classNameWrapper, "cursor-pointer")}>
      <InputFile {...rest} />

      {showImage}
    </div>
  );
};
