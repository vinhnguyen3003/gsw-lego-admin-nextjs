import { ComponentProps } from "react";

import { Textarea } from "@/components/ui/Textarea";
import { cn } from "@/utils";

export interface TextareaCustomProps extends ComponentProps<"textarea"> {
  classNameWrapper?: string;
  classNameTextArea?: string;
}

export const TextareaCustom = (props: TextareaCustomProps) => {
  const { classNameWrapper, classNameTextArea, disabled, ...rest } = props;
  return (
    <div
      className={cn(
        classNameWrapper,
        "h-20 w-full rounded-lg",
        "flex items-center",
        "border-input border-[1px] border-solid p-4",
        "focus-within:border-ring focus-within:ring-ring/50 focus-visible:ring-[3px]",
        "transition duration-75 ease-in",
        "shadow-xs",
        disabled ? "cursor-not-allowed border-0 bg-neutral-50" : "bg-white",
      )}
    >
      <Textarea className={classNameTextArea} disabled={disabled} {...rest} />
    </div>
  );
};
