import { ChevronDown } from "lucide-react";

import { useSidebar } from "@/components/ui/Sidebar";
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

  const { selectedClass, unselectedClass } = useSidebar();

  const textColor = isSelectedItem
    ? selectedClass?.textColor
    : unselectedClass?.textColor;

  if (!item.icon)
    return <LabelSidebar className={textColor} label={item.title} />;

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
