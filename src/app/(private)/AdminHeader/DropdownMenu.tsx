import { deleteCookie } from "cookies-next/client";
import { SettingsIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useContext } from "react";
import { toast } from "sonner";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/DropdownMenu";
import { ACCESS_TOKEN } from "@/constants/auth";
import { AppContext } from "@/contexts/app/app.context";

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
  const router = useRouter();
  const { dispatch, state } = useContext(AppContext);

  const handleLogout = () => {
    deleteCookie(ACCESS_TOKEN);
    dispatch({
      type: "SET_AUTHENTICATED",
      payload: {
        ...state,
        isAuthenticated: false,
        systemUser: state.systemUser,
      },
    });

    toast.success("Logout successful!");
    router.push("/login");
  };

  const handleAction = (item: DropdownItemType) => {
    if (item.alias === "logout") handleLogout();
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
