import { VariantProps } from "class-variance-authority";
import { ComponentProps } from "react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils";

import { ButtonCustom } from "..";

interface Props
  extends ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  title: string;
  classNameWrapper?: string;
  classNameText?: string;
  bgColor?: string;
}

export const CancelButton = (props: Props) => {
  const {
    title = "Cancel",
    classNameWrapper,
    classNameText = "text-base font-semibold text-white",
    bgColor = "bg-neutral-300 hover:bg-neutral-300",
    ...rest
  } = props;
  return (
    <ButtonCustom className={cn(classNameWrapper, bgColor)} {...rest}>
      <p className={classNameText}>{title}</p>
    </ButtonCustom>
  );
};
