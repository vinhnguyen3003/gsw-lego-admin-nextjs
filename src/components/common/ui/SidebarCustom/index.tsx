import { ReactNode } from "react";

import { Sidebar, SidebarSeparator } from "@/components/ui/Sidebar";
import { cn } from "@/utils";

import { SidebarHeaderCustom } from "./SidebarContentCustom/SidebarHeaderCustom";

interface SidebarCustomProps {
  titleSidebarHeader: string;
  sidebarClassName?: string;
  sidebarHeaderClassName?: string;
  sidebarTriggerClassName?: string;
  renderSidebarContent?: ReactNode;
}

const SidebarCustom = (props: SidebarCustomProps) => {
  const {
    titleSidebarHeader,
    sidebarClassName,
    sidebarHeaderClassName,
    sidebarTriggerClassName,
    renderSidebarContent,
  } = props;

  return (
    <Sidebar className={cn(sidebarClassName)}>
      {titleSidebarHeader && (
        <>
          <SidebarHeaderCustom
            titleSidebarHeader={titleSidebarHeader}
            sidebarHeaderClassName={sidebarHeaderClassName}
            sidebarTriggerClassName={sidebarTriggerClassName}
          />
          <SidebarSeparator className="mx-0" />
        </>
      )}

      {renderSidebarContent}
    </Sidebar>
  );
};

export default SidebarCustom;
