import { ReactNode } from "react";

import AppSidebarCustom from "../common/ui/AppSidebarCustom";
import { SidebarProvider } from "../ui/Sidebar";

const AuthLayout = async ({ children }: { children: ReactNode }) => {
  return (
    <SidebarProvider defaultOpen={true}>
      <AppSidebarCustom titleSidebarHeader="Podbricks Admin" />
      {/* <div className="w-full flex-1 overflow-hidden">
        <SideHeader />
        <main className="px-6 lg:px-10">{children}</main>
      </div> */}
    </SidebarProvider>
  );
};

export default AuthLayout;
