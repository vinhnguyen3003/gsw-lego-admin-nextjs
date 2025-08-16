import Link from "next/link";
import { usePathname } from "next/navigation";
import { MouseEvent } from "react";

import { useSidebar } from "@/components/ui/Sidebar";
import { cn } from "@/utils";

import { SidebarProps } from "..";
import { SidebarMenuButtonCustom } from "../SidebarMenuButtonCustom";
import { RenderMenuContent } from "./RenderMenuContent";

interface Props {
  item: SidebarProps;
  // eslint-disable-next-line no-unused-vars
  onClick: (e: MouseEvent<HTMLButtonElement, globalThis.MouseEvent>) => void;
  isOpen: boolean;
}

export const SidebarMenuButtonItem = (props: Props) => {
  const { item, onClick, isOpen } = props;

  const { selectedClass, unselectedClass } = useSidebar();

  const pathname = usePathname();

  const hasChildren = item.children && item.children.length > 0;
  const isSelectedItem = pathname.includes(item.alias);

  return (
    <SidebarMenuButtonCustom
      sidebarMenuButtonClassName={cn(
        "transition-all duration-300 hover:scale-[1.02]",
        "h-full px-3 py-4",
        isSelectedItem ? selectedClass?.bgColor : unselectedClass?.bgColor,
      )}
      onClick={onClick}
      renderMenuButton={
        <Link
          href={hasChildren ? "#" : `/${item.alias}`}
          className="cursor-pointer"
        >
          <RenderMenuContent
            isOpen={isOpen}
            item={item}
            isSelectedItem={isSelectedItem}
          />
        </Link>
      }
    />
  );
};
