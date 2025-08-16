import { Fragment, ReactNode } from "react";

import { SidebarContent, SidebarSeparator } from "@/components/ui/Sidebar";

import { PobBrickSidebarGroup } from "./SidebarGroupCustom/PobBrickSidebarGroup";

export interface SidebarProps {
  title: string;
  alias: string;
  icon?: ReactNode;
  children?: SidebarProps[];
}

interface SidebarContentProps {
  sidebarList: SidebarProps[];
  sidebarContentClassName?: string;
}

const SidebarContentCustom = (props: SidebarContentProps) => {
  const { sidebarList, sidebarContentClassName } = props;
  return (
    <SidebarContent className={sidebarContentClassName}>
      {sidebarList.map((sidebar: SidebarProps, index: number) => (
        <Fragment key={sidebar.alias}>
          <PobBrickSidebarGroup
            menuList={sidebar.children || []}
            groupLabel={sidebar.title}
          />

          {sidebarList.length !== index - 1 && <SidebarSeparator />}
        </Fragment>
      ))}
    </SidebarContent>
  );
};

export default SidebarContentCustom;
