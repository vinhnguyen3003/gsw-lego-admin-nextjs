import { ReactNode } from "react";

import { SidebarProps } from "..";
import { SidebarGroupCustom } from ".";

interface Props {
  menuList: SidebarProps[];
  groupLabel?: string;
  renderSidebarGroupLabelCustom?: ReactNode;
}

export const PobBrickSidebarGroup = (props: Props) => {
  const { menuList, groupLabel, renderSidebarGroupLabelCustom } = props;
  return (
    <SidebarGroupCustom
      menuList={menuList}
      groupLabel={groupLabel}
      renderSidebarGroupLabelCustom={renderSidebarGroupLabelCustom}
      SidebarGroupClassName="gap-3 px-4 py-8"
      SidebarGroupLabelClassName="h-fit text-sm"
      sidebarMenuClassname="flex flex-col gap-4"
    />
  );
};
