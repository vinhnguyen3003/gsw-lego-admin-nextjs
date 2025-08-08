"use client";

import { Root as SeparatorPrimitiveRoot } from "@radix-ui/react-separator";
import { ComponentProps } from "react";

import { cn } from "@/utils/index";

function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}: ComponentProps<typeof SeparatorPrimitiveRoot>) {
  return (
    <SeparatorPrimitiveRoot
      data-slot="separator"
      decorative={decorative}
      orientation={orientation}
      className={cn(
        "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        className,
      )}
      {...props}
    />
  );
}

export { Separator };
