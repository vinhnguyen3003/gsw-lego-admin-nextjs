import { ReactNode } from "react";

import { cn } from "@/utils";

import { FlexLayout } from "../FlexLayout";

interface Props {
  children: ReactNode;
  className?: string;
}

export const WrapperPage = (props: Props) => {
  const { children, className = "w-full bg-neutral-50 p-10" } = props;
  return (
    <FlexLayout direction="column" gap="gap-10" className={cn(className)}>
      {children}
    </FlexLayout>
  );
};
