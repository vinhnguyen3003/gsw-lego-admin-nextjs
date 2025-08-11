"use client";

import dynamic from "next/dynamic";

import {
  Sidebar,
  SidebarHeader,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/Sidebar";
import { cn } from "@/utils";

export const SidebarCustom = dynamic(
  () => import("./ui/SidebarContentCustom"),
  {
    ssr: false,
  },
);

const AppSidebar = () => {
  const { open } = useSidebar();
  return (
    <Sidebar className="!border-r-0 shadow-2xl">
      <SidebarHeader className="relative w-full px-6 py-4 text-xl font-semibold uppercase">
        Podbricks Admin
        <SidebarTrigger
          className={cn(
            "absolute top-[15px] cursor-pointer",
            "transition-all duration-300",
            open ? "-right-[15px] rotate-0" : "-right-[25px] rotate-180",
          )}
        />
      </SidebarHeader>

      <SidebarSeparator className="mx-0" />

      <SidebarCustom />
    </Sidebar>
  );
};

export default AppSidebar;
