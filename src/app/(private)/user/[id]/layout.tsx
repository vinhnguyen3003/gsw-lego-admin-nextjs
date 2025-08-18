"use client";

import { useParams } from "next/navigation";

import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { SidebarGroupCustom } from "@/components/common/ui/SidebarCustom/SidebarContentCustom/SidebarGroupCustom";
import { SidebarProvider } from "@/components/ui/Sidebar";
import { cn } from "@/utils";

import { AdminHeader } from "../../components/AdminHeader";
import { profileSidebarList } from "./contants/sidebar";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { id } = useParams();
  const getProfileSidebarList = id ? profileSidebarList(String(id)) : [];

  return (
    <>
      <AdminHeader titlePage="User detail" />
      <SidebarProvider
        defaultOpen={true}
        selectedClass={{
          bgColor:
            "bg-neutral-black hover:bg-neutral-black text-base font-semibold",
          textColor: "text-white",
        }}
        unselectedClass={{
          bgColor: "bg-none",
          textColor: "text-neutral-700 text-base font-medium",
        }}
      >
        <FlexLayout gap="gap-6" className="w-full">
          <SidebarGroupCustom
            menuList={getProfileSidebarList}
            groupContentClassName="flex flex-col gap-4"
            sidebarMenuClassname="w-[240px]"
            SidebarGroupClassName={cn(
              "max-h-max max-w-72",
              "rounded-lg border-[1px] border-solid border-neutral-100",
              "bg-white px-4 py-6",
            )}
          />

          <main className="flex w-full justify-center">{children}</main>
        </FlexLayout>
      </SidebarProvider>
    </>
  );
}
