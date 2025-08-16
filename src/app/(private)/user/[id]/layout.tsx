import { WrapperPage } from "@/components/common/ui/WrapperPage";
import { SidebarProvider } from "@/components/ui/Sidebar";

import { AdminHeader } from "../../components/AdminHeader";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <AdminHeader titlePage="User Detail" />
      <SidebarProvider defaultOpen={true}>
        sidebar nè
        <WrapperPage>
          <main>{children}</main>
        </WrapperPage>
      </SidebarProvider>
    </>
  );
}
