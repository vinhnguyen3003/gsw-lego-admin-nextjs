import { PobBrickSideBar } from "@/components/common/ui/SidebarCustom/PodBrickSidebar";
import { WrapperPage } from "@/components/common/ui/WrapperPage";
import { SidebarProvider } from "@/components/ui/Sidebar";

export default function PrivateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider defaultOpen={true}>
      <PobBrickSideBar />

      <WrapperPage>{children}</WrapperPage>
    </SidebarProvider>
  );
}
