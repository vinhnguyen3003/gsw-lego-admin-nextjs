"use client";

import { sidebarList } from "@/constants/sidebar";
import { cn } from "@/utils";

import SidebarCustom from ".";
import SidebarContentCustom from "./SidebarContentCustom";

export const PobBrickSideBar = () => {
  return (
    <SidebarCustom
      titleSidebarHeader="Podbricks Admin"
      sidebarClassName="!border-r-0 shadow-2xl"
      sidebarHeaderClassName="relative w-full px-6 py-4 text-xl font-semibold uppercase"
      sidebarTriggerClassName={cn(
        "absolute top-[15px] cursor-pointer",
        "transition-all duration-300",
      )}
      renderSidebarContent={
        <>
          <SidebarContentCustom sidebarList={sidebarList} />
        </>
      }
    />
  );
};
