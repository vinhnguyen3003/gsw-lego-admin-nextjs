"use client";

import { ReactNode } from "react";

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
} from "@/components/ui/Sidebar";

import { SidebarProps } from "..";
import { renderMenu } from "../SidebarMenuItem";

interface SidebarGroupCustomProps {
  SidebarGroupClassName?: string;
  SidebarGroupLabelClassName?: string;
  renderSidebarGroupLabelCustom?: ReactNode;
  groupLabel?: string;
  menuList: SidebarProps[];
  sidebarMenuClassname?: string;
  groupContentClassName?: string;
}
export const SidebarGroupCustom = (props: SidebarGroupCustomProps) => {
  const {
    groupLabel,
    menuList,
    SidebarGroupClassName = "gap-3 px-4 py-8",
    SidebarGroupLabelClassName = "h-fit text-sm",
    renderSidebarGroupLabelCustom,
    sidebarMenuClassname = "flex flex-col gap-4",
    groupContentClassName,
  } = props;
  return (
    <SidebarGroup className={SidebarGroupClassName}>
      {groupLabel && (
        <SidebarGroupLabel className={SidebarGroupLabelClassName}>
          {groupLabel}
        </SidebarGroupLabel>
      )}

      {renderSidebarGroupLabelCustom}

      <SidebarGroupContent className={groupContentClassName}>
        <SidebarMenu className={sidebarMenuClassname}>
          {renderMenu(menuList)}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
};
