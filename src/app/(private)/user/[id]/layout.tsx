"use client";

import dynamic from "next/dynamic";

import { FlexLayout } from "@/components/common/ui/FlexLayout";
import SidebarContentCustom from "@/components/common/ui/SidebarCustom/SidebarContentCustom";
import { WrapperPage } from "@/components/common/ui/WrapperPage";
import {
  Sidebar,
  SidebarContent,
  SidebarProvider,
} from "@/components/ui/Sidebar";

import { AdminHeader } from "../../components/AdminHeader";

// export const SidebarContentCustom = dynamic(
//   () => import("./SidebarContentCustom"),
//   {
//     ssr: false,
//   },
// );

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
            kakakkakka
          </SidebarContent>

          <WrapperPage className="p-0">
            <main>{children}</main>
          </WrapperPage>
        </FlexLayout>
      </SidebarProvider>
    </>
  );
}
