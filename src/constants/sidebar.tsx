import {
  CircleUser,
  FileClock,
  History,
  LayoutDashboard,
  MessageSquareText,
  Settings,
} from "lucide-react";

import { SidebarProps } from "@/components/common/ui/AppSidebarCustom/SidebarContentCustom";

const overviewSidebarList: SidebarProps[] = [
  {
    title: "Overview",
    alias: "overview",
    children: [
      {
        title: "Dashboard",
        alias: "dashboard",
        icon: <LayoutDashboard />,
      },
      {
        title: "User",
        alias: "user",
        icon: <CircleUser />,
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
        title: "History",
        alias: "history",
        icon: <History />,
        children: [
          {
            title: "User management",
            alias: "user-management",
            icon: <FileClock />,
          },
        ],
      },
      {
        title: "Live chat",
        alias: "live-chat",
        icon: <MessageSquareText />,
        children: [
          {
            title: "User management",
            alias: "user-management",
            icon: <Settings />,
          },
        ],
      },

      {
        title: "Config",
        alias: "config",
        icon: <Settings />,
        children: [
          {
            title: "User management",
            alias: "user-management",
            icon: <Settings />,
          },
        ],
      },
    ],
  },
];

export const sidebarList: SidebarProps[] = [
  ...overviewSidebarList,
  ...toolSidebarList,
];
