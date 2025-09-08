import { CircleUser, Settings, ShoppingCart, TagIcon } from "lucide-react";

import { SidebarProps } from "@/components/common/ui/SidebarCustom/SidebarContentCustom";

const overviewSidebarList: SidebarProps[] = [
  {
    title: "Overview",
    alias: "overview",
    children: [
      // {
      //   title: "Dashboard",
      //   alias: "dashboard",
      //   icon: <LayoutDashboard />,
      // },
      {
        title: "User",
        alias: "user",
        icon: <CircleUser />,
      },
      {
        title: "Orders Management",
        alias: "orders-management",
        icon: <ShoppingCart />,
      },
    ],
  },
];

const toolSidebarList: SidebarProps[] = [
  {
    title: "Tool",
    alias: "tool",
    children: [
      {
        title: "Tag",
        alias: "tag",
        icon: <TagIcon />,
      },
      {
        title: "Config",
        alias: "config-item",
        icon: <Settings />,
      },
    ],
  },
];

export const sidebarList: SidebarProps[] = [
  ...overviewSidebarList,
  ...toolSidebarList,
];
