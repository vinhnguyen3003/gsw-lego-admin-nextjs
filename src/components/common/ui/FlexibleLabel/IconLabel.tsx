import { ReactNode } from "react";

import { cn } from "@/utils";

import { FlexibleLabel } from ".";

interface IconLabelProps {
  prefixIcon: ReactNode;
  label: string;
  classNameLabel?: string;
  onClick?: () => void;
  classNameWrapper?: string;
}
export const IconLabel = (props: IconLabelProps) => {
  const { prefixIcon, label, classNameLabel, onClick, classNameWrapper } =
    props;
  return (
    <FlexibleLabel
      className={cn("gap-2", classNameWrapper)}
      prefixIcon={<div>{prefixIcon}</div>}
      labelCustom={<p className={classNameLabel}>{label}</p>}
      onClick={onClick}
    />
  );
};
