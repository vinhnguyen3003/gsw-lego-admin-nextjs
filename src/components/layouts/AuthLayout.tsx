import { cookies } from "next/headers";
import { ReactNode } from "react";

import AppSidebar from "../common/AppSidebar";
import { SidebarProvider } from "../ui/Sidebar";
import SideHeader from "./auth-layout/SideHeader";

const AuthLayout = async ({ children }: { children: ReactNode }) => {
  const cookieStore = await cookies();
  const defaultOpen = cookieStore.get("sidebar_state")?.value === "true";

  return (
    <SidebarProvider defaultOpen={defaultOpen}>
      <AppSidebar />
      <div className="w-full flex-1 overflow-hidden">
        <SideHeader />
        <main className="px-6 lg:px-10">{children}</main>
      </div>
    </SidebarProvider>
  );
};

export default AuthLayout;
