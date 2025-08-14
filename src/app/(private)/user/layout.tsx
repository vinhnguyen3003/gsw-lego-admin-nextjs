import { Label } from "@radix-ui/react-dropdown-menu";
import React from "react";

interface UserProfileLayoutProps {
  children: React.ReactNode;
}
const UserProfileLayout = ({ children }: UserProfileLayoutProps) => {
  return (
    <div className="flex flex-col gap-10">
      <Label className="text-3xl font-semibold">User Detail</Label>
      {children}
    </div>
  );
};

export default UserProfileLayout;
