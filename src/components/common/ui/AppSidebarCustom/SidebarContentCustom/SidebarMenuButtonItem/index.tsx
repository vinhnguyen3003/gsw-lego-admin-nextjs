import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { MouseEvent } from "react";

import { SidebarMenuButton } from "@/components/ui/Sidebar";
import { cn } from "@/utils";

import { SidebarProps } from "..";
import {
  IconLabelDropdownSidebar,
  IconLabelSidebar,
  LabelSidebar,
} from "./LabelSidebar";

interface Props {
  item: SidebarProps;
  // eslint-disable-next-line no-unused-vars
  onClick: (e: MouseEvent<HTMLButtonElement, globalThis.MouseEvent>) => void;
  isOpen: boolean;
}

const renderContent = (item: SidebarProps, isOpen: boolean) => {
  const isSelected = item.alias === "user";

  const textColor = isSelected ? "text-black" : "text-neutral-500";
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

export const SidebarMenuButtonItem = (props: Props) => {
  const { item, onClick, isOpen } = props;

  const hasChildren = item.children && item.children.length > 0;

  return (
    <SidebarMenuButton
      asChild
      onClick={onClick}
      className={cn(
        "transition-all duration-300 hover:scale-[1.02]",
        "h-full px-3 py-4",
        item.alias === "user" ? "bg-primary hover:bg-primary" : "bg-none",
      )}
    >
      <Link
        href={hasChildren ? "" : `/${item.alias}`}
        className="cursor-pointer"
      >
        {renderContent(item, isOpen)}
      </Link>
    </SidebarMenuButton>
  );
};
