import React, { ReactNode } from "react";

import {
  Table,
  TableBody,
  TableCaption,
  TableHeader,
} from "@/components/ui/Table";
import { cn } from "@/utils";

interface TableProps {
  tableRowHeader: ReactNode;
  tableRowBody: ReactNode;
  tableFooter?: ReactNode;
  caption?: string;
  classNameTableWrapper?: string;
  headerCustom?: ReactNode;
  footerCustom?: ReactNode;
}

export const TableCustom = (props: TableProps) => {
  const {
    tableRowBody,
    tableRowHeader,
    tableFooter,
    caption,
    classNameTableWrapper,
    headerCustom,
    footerCustom,
  } = props;

  return (
    <div className="w-full">
      {headerCustom}
      <Table classNameWrapper={cn(classNameTableWrapper)}>
        {caption && <TableCaption>{caption}</TableCaption>}
        <TableHeader>{tableRowHeader}</TableHeader>
        <TableBody>{tableRowBody}</TableBody>

        {tableFooter}
      </Table>

      {footerCustom}
    </div>
  );
};
