import { Label } from "@radix-ui/react-dropdown-menu";
import React from "react";

import UserDetailTabNav from "./components/UserDetailTabNav";

interface UserProfileLayoutProps {
  children: React.ReactNode;
}
const UserProfileLayout = ({ children }: UserProfileLayoutProps) => {
  return (
    <div className="flex flex-col gap-10">
      <Label className="text-3xl font-semibold">User Detail</Label>
      <div className="flex gap-6">
        <div className="h-fit w-1/5 bg-white">
          <UserDetailTabNav />
        </div>
        <div className="flex-1">{children}</div>
      </div>
    </div>
  );
};

export default UserProfileLayout;
