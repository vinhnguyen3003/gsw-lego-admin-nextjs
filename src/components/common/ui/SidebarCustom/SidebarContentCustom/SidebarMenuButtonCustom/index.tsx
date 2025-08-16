import { MouseEvent, ReactNode } from "react";

import { SidebarMenuButton } from "@/components/ui/Sidebar";
import { cn } from "@/utils";

interface SidebarMenuButtonProps {
  // eslint-disable-next-line no-unused-vars
  onClick: (e: MouseEvent<HTMLButtonElement, globalThis.MouseEvent>) => void;

  sidebarMenuButtonClassName?: string;
  renderMenuButton: ReactNode;
}

export const SidebarMenuButtonCustom = (props: SidebarMenuButtonProps) => {
  const { onClick, sidebarMenuButtonClassName, renderMenuButton } = props;

  return (
    <SidebarMenuButton
      asChild
      onClick={onClick}
      className={cn(sidebarMenuButtonClassName)}
    >
      {renderMenuButton}
    </SidebarMenuButton>
  );
};
