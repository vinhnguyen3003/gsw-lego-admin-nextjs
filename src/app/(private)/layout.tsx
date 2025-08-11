import AppSidebarCustom from "@/components/common/ui/AppSidebarCustom";
import { WrapperPage } from "@/components/common/ui/WrapperPage";
import { SidebarProvider } from "@/components/ui/Sidebar";

export default function PrivateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider defaultOpen={true}>
      <AppSidebarCustom titleSidebarHeader="Podbricks Admin" />

      <WrapperPage>{children}</WrapperPage>
    </SidebarProvider>
  );
}
