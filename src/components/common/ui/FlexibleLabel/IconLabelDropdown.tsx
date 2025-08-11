import { ReactNode } from "react";

import { cn } from "@/utils";

import { FlexibleLabel } from ".";

interface IconLabelDropdownProps {
  prefixIcon: ReactNode;
  suffixIcon: ReactNode;
  label: string;
  classNameLabel?: string;
  onClick?: () => void;
  classNameWrapper?: string;
}
export const IconLabelDropdown = (props: IconLabelDropdownProps) => {
  const {
    prefixIcon,
    label,
    classNameLabel,
    onClick,
    classNameWrapper,
    suffixIcon,
  } = props;
  return (
    <FlexibleLabel
      prefixIcon={<div>{prefixIcon}</div>}
      labelCustom={<p className={cn("w-full", classNameLabel)}>{label}</p>}
      suffixIcon={<div>{suffixIcon}</div>}
      className={cn("gap-2", classNameWrapper)}
      onClick={onClick}
    />
  );
};
