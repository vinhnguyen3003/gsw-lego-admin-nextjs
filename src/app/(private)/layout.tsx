"use client";

import { Suspense } from "react";

import { PobBrickSideBar } from "@/components/common/ui/SidebarCustom/PodBrickSidebar";
import { WrapperPage } from "@/components/common/ui/WrapperPage";
import { SidebarProvider } from "@/components/ui/Sidebar";
import { useGetProfile } from "@/hooks/auth/useGetProfile";

export default function PrivateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useGetProfile();

  return (
    <SidebarProvider
      defaultOpen={true}
      selectedClass={{
        bgColor: "bg-primary-500 hover:bg-primary-500",
        textColor: "text-primary-900 text-base font-semibold",
      }}
      unselectedClass={{
        bgColor: "bg-none",
        textColor: "text-neutral-500 text-base font-medium",
      }}
    >
      <PobBrickSideBar />

      <WrapperPage>
        <Suspense fallback={<>Loading fallback...</>}>{children}</Suspense>
      </WrapperPage>
    </SidebarProvider>
  );
}
