import { Ban, NotebookIcon, Rocket, UserRound } from "lucide-react";

import { SidebarProps } from "@/components/common/ui/SidebarCustom/SidebarContentCustom";

export const profileSidebarList = (id: string): SidebarProps[] => {
  return [
    {
      title: "Profile",
      alias: `user/${id}/profile`,
      icon: <Rocket />,
    },
    {
      title: "Character list",
      alias: `user/${id}/character-list`,
      icon: <UserRound />,
    },
    // {
    //   title: "History",
    //   alias: "history",
    //   icon: <History />,
    //   children: [
    //     {
    //       title: "Transaction",
    //       alias: "transaction",
    //       icon: <ClosedCaption />,
    //     },
    //   ],
    // },
    // {
    //   title: "Security",
    //   alias: `user/${id}/security`,
    //   icon: <ShieldCheck />,
    // },
    {
      title: "Ban account",
      alias: `user/${id}/ban-account`,
      icon: <Ban />,
    },
    {
      title: "Note",
      alias: `user/${id}/note`,
      icon: <NotebookIcon />,
    },
  ];
};

export const configItemSidebarList = (): SidebarProps[] => {
  return [
    {
      title: "Hats and Hair",
      alias: "config-item/hats-and-hair",
    },
    {
      title: "Heads",
      alias: "config-item/heads",
    },
    {
      title: "Bodies",
      alias: "config-item/bodies",
    },
    {
      title: "Legs",
      alias: "config-item/legs",
    },
    {
      title: "Extra Accessories",
      alias: "config-item/extra-accessories",
    },
  ];
};
