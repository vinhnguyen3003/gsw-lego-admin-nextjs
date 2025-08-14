import { ReactNode } from "react";

import { cn } from "@/utils";

import { FlexLayout } from "../FlexLayout";

interface Props {
  prefixIcon?: ReactNode;
  labelCustom: ReactNode;
  suffixIcon?: ReactNode;
  className?: string;
  isTrigger?: boolean;
  onClick?: () => void;
}

export const FlexibleLabel = (props: Props) => {
  const { labelCustom, className, prefixIcon, suffixIcon, onClick } = props;
  return (
    <FlexLayout
      direction="row"
      alignItems="center"
      className={cn("h-full w-full", className)}
      onClick={onClick}
    >
      {prefixIcon}
      {labelCustom}
      {suffixIcon}
    </FlexLayout>
  );
};
