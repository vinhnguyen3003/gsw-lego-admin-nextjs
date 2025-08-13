import AppSidebarCustom from "@/components/common/ui/AppSidebarCustom";
import { WrapperPage } from "@/components/common/ui/WrapperPage";
import { SidebarProvider } from "@/components/ui/Sidebar";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider defaultOpen={true}>
      sidebar nè
      <WrapperPage>
        <main>{children}</main>
      </WrapperPage>
    </SidebarProvider>
  );
}
