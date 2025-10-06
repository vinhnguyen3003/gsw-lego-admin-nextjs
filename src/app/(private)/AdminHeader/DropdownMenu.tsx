import { SettingsIcon } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/DropdownMenu";
import { useLogout } from "@/hooks/auth/useLogout";
import { SETTING_DROPDOWN_ALLIAS } from "@/types/common";

interface DropdownItemType {
  label: string;
  alias: string;
}

const DROPDOWN_ITEMS: DropdownItemType[] = [
  // {
  //   label: "Change Password",
  //   alias: SETTING_DROPDOWN_ALLIAS.CHANGE_PASSWORD,
  // },
  { label: "Logout", alias: SETTING_DROPDOWN_ALLIAS.LOGOUT },
];

export const DropdownMenuHeader = () => {
  const { handleLogout } = useLogout();

  const handleAction = (item: DropdownItemType) => {
    if (item.alias === SETTING_DROPDOWN_ALLIAS.LOGOUT) handleLogout();
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="cursor-pointer">
        <SettingsIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {/* <DropdownMenuLabel>My Account</DropdownMenuLabel> */}
        <DropdownMenuSeparator />
        {DROPDOWN_ITEMS.map((item) => (
          <DropdownMenuItem
            key={item.label}
            onClick={() => handleAction(item)}
            className="cursor-pointer"
          >
            {item.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
