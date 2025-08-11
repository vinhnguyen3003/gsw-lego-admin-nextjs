import { Fragment, ReactNode } from "react";

import { SidebarContent, SidebarSeparator } from "@/components/ui/Sidebar";
import { sidebarList } from "@/constants/sidebar";

import { SidebarGroupCustom } from "./SidebarGroupCustom";

export interface SidebarProps {
  title: string;
  alias: string;
  icon?: ReactNode;
  children?: SidebarProps[];
}

const SidebarContentCustom = () => {
  return (
    <SidebarContent>
      {sidebarList.map((sidebar: SidebarProps, index: number) => (
        <Fragment key={sidebar.alias}>
          <SidebarGroupCustom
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
