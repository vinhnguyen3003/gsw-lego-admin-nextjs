"use client";

import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { WrapperPage } from "@/components/common/ui/WrapperPage";
import { SidebarContent, SidebarProvider } from "@/components/ui/Sidebar";

import { AdminHeader } from "../../components/AdminHeader";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <AdminHeader titlePage="User detail" />
      <SidebarProvider defaultOpen={true}>
        <FlexLayout gap="gap-40">
          <SidebarContent className="max-h-96 bg-red-600">
            profile sidebar
          </SidebarContent>

          <WrapperPage className="p-0">
            <main>{children}</main>
          </WrapperPage>
        </FlexLayout>
      </SidebarProvider>
    </>
  );
}
