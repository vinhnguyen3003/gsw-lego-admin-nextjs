"use client";

import { useState } from "react";

import { SidebarMenu, SidebarMenuItem } from "@/components/ui/Sidebar";
import { cn } from "@/utils";

import { SidebarProps } from "..";
import { SidebarMenuButtonItem } from "../SidebarMenuButtonItem";

interface RenderMenuLevelProps {
  items: SidebarProps[];
  level: number;
}

export const RenderMenuLevel = (props: RenderMenuLevelProps) => {
  const { items, level } = props;

  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});

  const toggleOpen = (alias: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [alias]: !prev[alias],
    }));
  };

  return items.map((item) => {
    const hasChildren = item.children && item.children.length > 0;
    const isOpen = openItems[item.alias];

    return (
      <SidebarMenuItem
        className={cn("flex flex-col gap-2", level > 0 ? "pl-2" : "")}
        key={item.alias}
      >
        <SidebarMenuButtonItem
          item={item}
          isOpen={isOpen}
          onClick={() => {
            toggleOpen(item.alias);
          }}
        />

        {hasChildren && isOpen && (
          <SidebarMenu>
            <RenderMenuLevel items={item.children || []} level={level + 1} />
          </SidebarMenu>
        )}
      </SidebarMenuItem>
    );
  });
};
