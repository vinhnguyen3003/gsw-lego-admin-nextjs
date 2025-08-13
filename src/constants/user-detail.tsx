import { History, OctagonMinus, Rocket, ShieldCheck, User } from "lucide-react";

export enum USER_DETAIL_TAB_NAME {
  PROFILE = "Profile",
  CHARACTER_LIST = "Character List",
  HISTORY = "History",
  SECURITY = "Security",
  BAN_ACCOUNT = "Ban Account",
}

export const USER_DETAIL_PAGE_LINK = {
  [USER_DETAIL_TAB_NAME.PROFILE]: "user/profile",
  [USER_DETAIL_TAB_NAME.CHARACTER_LIST]: "user/character-list",
  [USER_DETAIL_TAB_NAME.HISTORY]: "user/history",
  [USER_DETAIL_TAB_NAME.SECURITY]: "user/security",
  [USER_DETAIL_TAB_NAME.BAN_ACCOUNT]: "user/ban-account",
};

export const USER_DETAIL_TAB = [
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
