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
}

export const SubmitButton = (props: Props) => {
  const {
    title,
    classNameWrapper,
    classNameText = "text-base font-semibold text-black",
    ...rest
  } = props;
  return (
    <ButtonCustom className={cn(classNameWrapper)} {...rest}>
      <p className={classNameText}>{title}</p>
    </ButtonCustom>
  );
};
