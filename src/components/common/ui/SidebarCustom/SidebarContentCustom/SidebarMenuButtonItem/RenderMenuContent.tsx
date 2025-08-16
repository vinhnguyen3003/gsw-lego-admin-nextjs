import { ChevronDown } from "lucide-react";

import { cn } from "@/utils";

import { SidebarProps } from "..";
import {
  IconLabelDropdownSidebar,
  IconLabelSidebar,
  LabelSidebar,
} from "./LabelSidebar";

interface Props {
  item: SidebarProps;
  isOpen: boolean;
  isSelectedItem: boolean;
}

export const RenderMenuContent = (props: Props) => {
  const { item, isOpen, isSelectedItem } = props;

  const textColor = isSelectedItem ? "text-black" : "text-neutral-500";

  if (!item.icon) return <LabelSidebar label={item.title} />;

  if (!item.children)
    return (
      <IconLabelSidebar
        label={item.title}
        prefixIcon={<div className={textColor}>{item.icon}</div>}
        classNameLabel={textColor}
      />
    );

  return (
    <IconLabelDropdownSidebar
      label={item.title}
      classNameLabel={textColor}
      prefixIcon={<div className={textColor}>{item.icon}</div>}
      suffixIcon={
        <ChevronDown
          className={cn(
            isOpen ? "-rotate-90" : "rotate-0",
            "transition-all duration-300 ease-in-out",
          )}
        />
      }
    />
  );
};
