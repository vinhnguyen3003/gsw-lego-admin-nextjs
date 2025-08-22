import { SettingsIcon } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/DropdownMenu";

interface DropdownItemType {
  label: string;
  alias: string;
}

const DROPDOWN_ITEMS: DropdownItemType[] = [
  {
    label: "Change Password",
    alias: "change-password",
  },
  { label: "Logout", alias: "logout" },
];

export const DropdownMenuHeader = () => {
  const handleAction = (item: DropdownItemType) => {
    console.log(item);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="cursor-pointer">
        <SettingsIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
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
