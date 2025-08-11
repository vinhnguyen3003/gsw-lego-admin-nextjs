"use client";

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
} from "@/components/ui/Sidebar";

import { SidebarProps } from "..";
import { renderMenu } from "../SidebarMenuItem";

interface Props {
  groupLabel?: string;
  menuList: SidebarProps[];
}
export const SidebarGroupCustom = (props: Props) => {
  const { groupLabel, menuList } = props;
  return (
    <SidebarGroup className="gap-3 px-4 py-8">
      {groupLabel && (
        <SidebarGroupLabel className="h-fit text-sm">
          {groupLabel}
        </SidebarGroupLabel>
      )}
      <SidebarGroupContent>
        <SidebarMenu className="flex flex-col gap-4">
          {renderMenu(menuList)}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
};
