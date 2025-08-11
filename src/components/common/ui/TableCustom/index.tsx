import React, { ReactNode } from "react";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/utils";
export interface Column {
  title: string;
  value: string;
  // eslint-disable-next-line no-unused-vars
  render?: (value: number | string) => ReactNode;
}

interface TableCustomProps<T> {
  columns: (Column & {
    // eslint-disable-next-line no-unused-vars
    render?: (value: any, row: T) => ReactNode;
    className?: string;
    cellClassName?: string;
  })[];
  data: T[];
  caption?: string;
  footer?: ReactNode;
}

export const TableCustom = <T extends Record<string, any>>(
  props: TableCustomProps<T>,
) => {
  const { columns, data, caption, footer } = props;

  return (
    <Table>
      {caption && <TableCaption>{caption}</TableCaption>}
      <TableHeader>
        <TableRow className="!border-b-0 bg-neutral-100">
          {columns.map((col, index) => (
            <TableHead
              key={`${col.value}_${index}`}
              className="p-6 text-center text-base font-medium"
            >
              {col.title}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((row, rowIndex) => (
          <TableRow
            key={`${row.id}_${rowIndex}`}
            className="border-neutral-100 bg-white"
          >
            {columns.map((col, index) => (
              <TableCell
                key={`${col.value}_${index}`}
                className={cn(col.cellClassName, "p-6 text-center")}
              >
                {col.render ? col.render(row[col.value], row) : row[col.value]}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>

      <TableFooter className="border-t-neutral-50 bg-white">
        <TableRow>
          <TableCell colSpan={5} className="text-center">
            {footer}
          </TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
};
