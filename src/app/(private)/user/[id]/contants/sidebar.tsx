import {
  Ban,
  ClosedCaption,
  History,
  Rocket,
  ShieldCheck,
  UserRound,
} from "lucide-react";

import { SidebarProps } from "@/components/common/ui/SidebarCustom/SidebarContentCustom";

export const profileSidebarList: SidebarProps[] = [
  {
    title: "Profile",
    alias: "profile",
    icon: <Rocket />,
  },
  {
    title: "Character list",
    alias: "character-list",
    icon: <UserRound />,
  },
  {
    title: "History",
    alias: "history",
    icon: <History />,
    children: [
      {
        title: "Transaction",
        alias: "transaction",
        icon: <ClosedCaption />,
      },
    ],
  },
  {
    title: "Security",
    alias: "security",
    icon: <ShieldCheck />,
  },
  {
    title: "Ban account",
    alias: "ban-account",
    icon: <Ban />,
  },
];
