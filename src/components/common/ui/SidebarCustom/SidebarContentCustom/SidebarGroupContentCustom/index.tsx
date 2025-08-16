import { SidebarGroupContent, SidebarMenu } from "@/components/ui/Sidebar";

import { SidebarProps } from "..";
import { renderMenu } from "../SidebarMenuItem";

interface Props {
  menuList: SidebarProps[];
  sidebarMenuClassname?: string;
  groupContentClassName?: string;
}

export const SidebarGroupContentCustom = (props: Props) => {
  const { menuList, groupContentClassName, sidebarMenuClassname } = props;

  return (
    <SidebarGroupContent className={groupContentClassName}>
      <SidebarMenu className={sidebarMenuClassname}>
        {renderMenu(menuList)}
      </SidebarMenu>
    </SidebarGroupContent>
  );
};
