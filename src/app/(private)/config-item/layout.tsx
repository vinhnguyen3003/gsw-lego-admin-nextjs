"use client";

import { useEffect, useState } from "react";

import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { SidebarProps } from "@/components/common/ui/SidebarCustom/SidebarContentCustom";
import { SidebarGroupCustom } from "@/components/common/ui/SidebarCustom/SidebarContentCustom/SidebarGroupCustom";
import { SkeletonCustom } from "@/components/common/ui/SkeletonCustom";
import { SidebarProvider } from "@/components/ui/Sidebar";
import { useGetAllCategory } from "@/hooks/category/useGetAllCategory";
import { cn } from "@/utils";

import { AdminHeader } from "../AdminHeader";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarConfigItem, setSidebarConfigItem] = useState<SidebarProps[]>(
    [],
  );

  const [isLoading, setIsLoading] = useState<boolean>(true);

  const { categoryList } = useGetAllCategory();

  useEffect(() => {
    if (!categoryList || categoryList.rows.length === 0) return;

    const dataSidebar: SidebarProps[] = categoryList.rows.map((category) => {
      return {
        title: category.metadata.i18n.en,
        alias: `config-item/${category._id}`,
      };
    });

    setSidebarConfigItem(dataSidebar);
    setIsLoading(false);
  }, [categoryList]);

  return (
    <>
      <AdminHeader titlePage="Config Item" />
      <SidebarProvider
        defaultOpen={true}
        selectedClass={{
          bgColor: "bg-neutral-black hover:bg-neutral-black",
          textColor: "text-white text-base font-semibold",
        }}
        unselectedClass={{
          bgColor: "bg-none",
          textColor: "text-neutral-700 text-base font-medium",
        }}
      >
        <FlexLayout gap="gap-6" className="w-full">
          {isLoading ? (
            <SkeletonCustom height="h-[400px]" width="w-[30%]" />
          ) : (
            <SidebarGroupCustom
              menuList={sidebarConfigItem}
              groupContentClassName="flex flex-col gap-4"
              sidebarMenuClassname="w-[240px]"
              SidebarGroupClassName={cn(
                "max-h-max max-w-72",
                "rounded-lg border-[1px] border-solid border-neutral-100",
                "bg-white px-4 py-6",
              )}
            />
          )}

          <main className="flex w-full justify-center">{children}</main>
        </FlexLayout>
      </SidebarProvider>
    </>
  );
}
