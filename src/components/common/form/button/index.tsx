import { VariantProps } from "class-variance-authority";
import { ComponentProps, ReactNode } from "react";

import { Button, buttonVariants } from "@/components/ui/Button";
import { cn } from "@/utils";

export interface Props
  extends ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  children: ReactNode;
  height?: string;
  width?: string;
  bgColor?: string;
}

export const ButtonCustom = (props: Props) => {
  const {
    children,
    className,
    height = "h-[44px]",
    width = "w-full",
    bgColor,
    ...rest
  } = props;
  return (
    <Button
      className={cn(
        "w-full cursor-pointer p-3",
        className,
        height,
        width,
        bgColor,
      )}
      {...rest}
    >
      {children}
    </Button>
  );
};
