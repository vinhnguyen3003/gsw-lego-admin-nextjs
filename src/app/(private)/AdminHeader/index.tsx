"use client";

import { CircleUserIcon } from "lucide-react";

import { FlexLayout } from "@/components/common/ui/FlexLayout";

import { DropdownMenuHeader } from "./DropdownMenu";

interface Props {
  titlePage: string;
}

export const AdminHeader = (props: Props) => {
  const { titlePage } = props;
  return (
    <header>
      <FlexLayout
        justifyContent="between"
        alignItems="center"
        className="w-full"
      >
        <h1 className="w-full text-xl font-semibold lg:text-[32px]">
          {titlePage}
        </h1>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <CircleUserIcon className="text-black" />
            <p className="text-base font-medium">Admin</p>
          </div>
          <DropdownMenuHeader />
        </div>
      </FlexLayout>
    </header>
  );
};
