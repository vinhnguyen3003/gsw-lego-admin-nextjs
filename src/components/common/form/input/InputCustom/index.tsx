import { ComponentProps, ReactNode } from "react";

import { Input } from "@/components/ui/Input";
import { cn } from "@/utils";

export interface InputCustomProps extends ComponentProps<"input"> {
  classNameWrapper?: string;
  classNameInput?: string;
  prefixIcon?: ReactNode;
  suffixIcon?: ReactNode;
}

export const InputCustom = (props: InputCustomProps) => {
  const {
    classNameWrapper,
    prefixIcon,
    suffixIcon,
    classNameInput,
    disabled,
    ...rest
  } = props;
  return (
    <div
      className={cn(
        classNameWrapper,
        "h-12 w-full rounded-xl",
        "flex items-center",
        "border-input border-[1px] border-solid p-4",
        "focus-within:border-ring focus-within:ring-ring/50 focus-visible:ring-[3px]",
        "transition duration-75 ease-in",
        "shadow-xs",
        disabled ? "cursor-not-allowed border-0 bg-neutral-50" : "bg-white",
      )}
    >
      {prefixIcon}

      <Input className={classNameInput} disabled={disabled} {...rest} />

      {suffixIcon}
    </div>
  );
};
