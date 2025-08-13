import React from "react";

import { SidebarGroupCustom } from "@/components/common/ui/AppSidebarCustom/SidebarContentCustom/SidebarGroupCustom";
import { USER_DETAIL_TAB } from "@/constants/user-detail";

const UserDetailTabNav = () => {
  return <SidebarGroupCustom menuList={USER_DETAIL_TAB} />;
};

export default UserDetailTabNav;
