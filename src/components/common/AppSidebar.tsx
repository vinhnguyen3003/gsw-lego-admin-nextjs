"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/Sidebar";
import { OVERVIEW_MENU, TOOLS_MENU } from "@/constants/sidebar";
import { cn } from "@/utils";

const AppSidebar = () => {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader className="px-6 py-4 text-2xl font-semibold uppercase">
        Podbricks Admin
      </SidebarHeader>
      <SidebarSeparator />
      <SidebarContent>
        <SidebarGroup className="gap-3 px-6 py-8">
          <SidebarGroupLabel className="h-fit">Overview</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {OVERVIEW_MENU.map((item) => {
                const isActive = pathname.startsWith(item.url);
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      size="lg"
                      asChild
                      className={cn(
                        "text-neutral-500",
                        isActive &&
                          "bg-primary text-primary-foreground hover:bg-primary/90",
                      )}
                    >
                      <Link href={item.url}>
                        <i className={cn(item.icon, "text-2xl")} />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarSeparator />
        <SidebarGroup className="gap-3 px-6 py-8">
          <SidebarGroupLabel className="h-fit">Tools</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {TOOLS_MENU.map((item) => {
                const isActive = pathname.startsWith(item.url);
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      size="lg"
                      asChild
                      className={cn(
                        "text-neutral-500",
                        isActive &&
                          "bg-sidebar-accent text-sidebar-accent-foreground",
                      )}
                    >
                      <Link href={item.url}>
                        <i className={cn(item.icon, "text-2xl")} />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
};

export default AppSidebar;
