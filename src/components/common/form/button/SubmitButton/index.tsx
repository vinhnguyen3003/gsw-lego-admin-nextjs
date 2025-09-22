import { VariantProps } from "class-variance-authority";
import { ComponentProps } from "react";

import { buttonVariants } from "@/components/ui/Button";
import { cn } from "@/utils";

import { ButtonCustom } from "..";

interface Props
  extends ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  title: string;
  classNameWrapper?: string;
  classNameText?: string;
  isLoading?: boolean;
}

export const SubmitButton = (props: Props) => {
  const {
    title,
    classNameWrapper,
    isLoading,
    classNameText = "text-base font-semibold text-black",
    ...rest
  } = props;
  return (
    <ButtonCustom
      className={cn(classNameWrapper)}
      loading={isLoading}
      disabled={isLoading}
      {...rest}
    >
      <p className={classNameText}>{title}</p>
    </ButtonCustom>
  );
};
