import { OptionType } from "@/types/select";
import { USER_LABEL } from "@/types/user/user.type";

export const labelOptions: OptionType[] = [
  {
    label: "New",
    value: USER_LABEL.NEW,
  },
  {
    label: "Loyal",
    value: USER_LABEL.LOYAL,
  },
  {
    label: "Vip",
    value: USER_LABEL.VIP,
  },
];
