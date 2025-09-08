"use client";

import { Suspense } from "react";

import { PobBrickSideBar } from "@/components/common/ui/SidebarCustom/PodBrickSidebar";
import { WrapperPage } from "@/components/common/ui/WrapperPage";
import { SidebarProvider } from "@/components/ui/Sidebar";
import { Skeleton } from "@/components/ui/Skeleton";
import { useGetProfile } from "@/hooks/auth/useGetProfile";

export default function PrivateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isLoading } = useGetProfile();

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
        <Suspense
          fallback={isLoading && <Skeleton className="h-screen w-full" />}
        >
          {children}
        </Suspense>
      </WrapperPage>
    </SidebarProvider>
  );
}
