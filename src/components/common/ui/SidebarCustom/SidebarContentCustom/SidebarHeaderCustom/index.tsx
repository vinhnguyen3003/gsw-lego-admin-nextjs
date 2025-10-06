"use client";

import {
  SidebarHeader,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/Sidebar";
import { cn } from "@/utils";

interface SidebarHeaderProps {
  titleSidebarHeader: string;
  sidebarHeaderClassName?: string;
  sidebarTriggerClassName?: string;
}

export const SidebarHeaderCustom = (props: SidebarHeaderProps) => {
  const {
    titleSidebarHeader,
    sidebarHeaderClassName,
    sidebarTriggerClassName,
  } = props;

  const { open } = useSidebar();

  return (
    <SidebarHeader className={sidebarHeaderClassName}>
      {titleSidebarHeader}

      <SidebarTrigger
        className={cn(
          sidebarTriggerClassName,
          open ? "-right-[15px] rotate-0" : "-right-[25px] rotate-180",
        )}
      />
    </SidebarHeader>
  );
};
