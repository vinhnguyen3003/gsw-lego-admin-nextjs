import { VariantProps } from "class-variance-authority";
import { ComponentProps } from "react";

import { buttonVariants } from "@/components/ui/Button";
import { cn } from "@/utils";

import { ButtonCustom } from "..";

interface Props
  extends ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  title?: string;
  classNameWrapper?: string;
  classNameText?: string;
  bgColor?: string;
  border?: string;
}

export const CancelButton = (props: Props) => {
  const {
    title = "Cancel",
    classNameWrapper,
    classNameText = "text-base font-semibold text-black",
    bgColor = "bg-white hover:bg-white",
    border = "border-[1px] border-solid border-neutral-400",
    ...rest
  } = props;
  return (
    <ButtonCustom className={cn(classNameWrapper, border, bgColor)} {...rest}>
      <p className={classNameText}>{title}</p>
    </ButtonCustom>
  );
};
