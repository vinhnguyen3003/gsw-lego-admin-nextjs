import { History, OctagonMinus, Rocket, ShieldCheck, User } from "lucide-react";
import React from "react";

import { SidebarGroupCustom } from "@/components/common/ui/AppSidebarCustom/SidebarContentCustom/SidebarGroupCustom";
import {
  USER_DETAIL_PAGE_LINK,
  USER_DETAIL_TAB_NAME,
} from "@/constants/user-detail";

const USER_PROFILE_TAB = [
  {
    icon: <Rocket />,
    title: USER_DETAIL_TAB_NAME.PROFILE,
    alias: USER_DETAIL_PAGE_LINK[USER_DETAIL_TAB_NAME.PROFILE],
  },
  {
    icon: <User />,
    title: USER_DETAIL_TAB_NAME.CHARACTER_LIST,
    alias: USER_DETAIL_PAGE_LINK[USER_DETAIL_TAB_NAME.CHARACTER_LIST],
  },
  {
    icon: <History />,
    title: USER_DETAIL_TAB_NAME.HISTORY,
    alias: USER_DETAIL_PAGE_LINK[USER_DETAIL_TAB_NAME.HISTORY],
  },
  {
    icon: <ShieldCheck />,
    title: USER_DETAIL_TAB_NAME.SECURITY,
    alias: USER_DETAIL_PAGE_LINK[USER_DETAIL_TAB_NAME.SECURITY],
  },
  {
    icon: <OctagonMinus />,
    title: USER_DETAIL_TAB_NAME.BAN_ACCOUNT,
    alias: USER_DETAIL_PAGE_LINK[USER_DETAIL_TAB_NAME.BAN_ACCOUNT],
  },
];

const UserDetailTabNav = () => {
  return <SidebarGroupCustom menuList={USER_PROFILE_TAB} />;
};

export default UserDetailTabNav;
