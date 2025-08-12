import React, { ReactNode } from "react";

import {
  Table,
  TableBody,
  TableCaption,
  TableHeader,
} from "@/components/ui/table";

interface TableProps {
  tableRowHeader: ReactNode;
  tableRowBody: ReactNode;
  tableFooter?: ReactNode;
  caption?: string;
}

export const TableCustom = (props: TableProps) => {
  const { tableRowBody, tableRowHeader, tableFooter, caption } = props;

  return (
    <Table>
      {caption && <TableCaption>{caption}</TableCaption>}
      <TableHeader>{tableRowHeader}</TableHeader>
      <TableBody>{tableRowBody}</TableBody>

      {tableFooter}
    </Table>
  );
};
