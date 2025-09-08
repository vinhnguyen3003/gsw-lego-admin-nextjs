import { ReactNode } from "react";

import { cn } from "@/utils";

import { FlexibleLabel } from "../../../FlexibleLabel";
import { IconLabel } from "../../../FlexibleLabel/IconLabel";
import { IconLabelDropdown } from "../../../FlexibleLabel/IconLabelDropdown";

interface PropsLabelSidebar {
  label: string;
}
export const LabelSidebar = (props: PropsLabelSidebar) => {
  const { label } = props;
  return (
    <FlexibleLabel
      labelCustom={
        <p className="text-base font-medium text-neutral-500">{label}</p>
      }
    />
  );
};

interface IconLabelSidebarProps {
  label: string;
  prefixIcon: ReactNode;
  classNameLabel?: string;
}

export const IconLabelSidebar = (props: IconLabelSidebarProps) => {
  const { label, prefixIcon, classNameLabel } = props;
  return (
    <IconLabel
      label={label}
      prefixIcon={prefixIcon}
      classNameWrapper="gap-2"
      classNameLabel={cn("text-base font-medium", classNameLabel)}
    />
  );
};

interface IconLabelDropdownSidebarProps {
  label: string;
  prefixIcon: ReactNode;
  suffixIcon: ReactNode;
  classNameLabel?: string;
}

export const IconLabelDropdownSidebar = (
  props: IconLabelDropdownSidebarProps,
) => {
  const { label, prefixIcon, suffixIcon, classNameLabel } = props;
  return (
    <IconLabelDropdown
      label={label}
      prefixIcon={prefixIcon}
      suffixIcon={suffixIcon}
      classNameWrapper="gap-2"
      classNameLabel={cn("text-base font-medium", classNameLabel)}
    />
  );
};
