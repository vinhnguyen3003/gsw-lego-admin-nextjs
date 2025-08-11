import { ReactNode } from "react";

import AppSidebar from "../common/AppSidebar";
import { SidebarProvider } from "../ui/Sidebar";
import SideHeader from "./auth-layout/SideHeader";

const AuthLayout = async ({ children }: { children: ReactNode }) => {
  return (
    <SidebarProvider defaultOpen={false}>
      <AppSidebar />
      {/* <div className="w-full flex-1 overflow-hidden">
        <SideHeader />
        <main className="px-6 lg:px-10">{children}</main>
      </div> */}
    </SidebarProvider>
  );
};

export default AuthLayout;
