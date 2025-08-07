"use client";

import { usePathname } from "next/navigation";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/DropdownMenu";
import { cleanPath } from "@/utils/pathname";
import { PAGE_TITLES } from "@/constants/common";
import { SidebarTrigger } from "@/components/ui/Sidebar";

const SideHeader = () => {
  const pathname = usePathname();
  const cleanPathname = cleanPath(pathname, { stripLeadingSlash: true });
  const displayPageName = PAGE_TITLES[cleanPathname];

  const DROPDOWN_ITEMS = [
    {
      label: "Change Password",
      action: () => console.log("Change Password clicked"),
    },
    { label: "Logout", action: () => console.log("Logout clicked") },
  ];

  return (
    <header className="relative flex w-full items-center justify-between p-6 lg:p-10">
      <SidebarTrigger className="absolute top-2 left-0 cursor-pointer" />
      <h1 className="text-xl font-semibold lg:text-[32px]">
        {displayPageName}
      </h1>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <i className="icon-user-circle" />
          <span className="hidden lg:block">Admin</span>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger className="cursor-pointer">
            <i className="icon-setting text-2xl" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {DROPDOWN_ITEMS.map((item) => (
              <DropdownMenuItem
                key={item.label}
                onClick={item.action}
                className="cursor-pointer"
              >
                {item.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

export default SideHeader;
