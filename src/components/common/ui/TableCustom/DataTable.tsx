import { ReactNode } from "react";

import {
  TableCell,
  TableFooter,
  TableHead,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/utils";

import { TableCustom } from ".";

export interface Column {
  title: string;
  value: string;
  // eslint-disable-next-line no-unused-vars
  render?: (value: number | string) => ReactNode;
}

export interface TableCustomProps<T> {
  columns: (Column & {
    // eslint-disable-next-line no-unused-vars, @typescript-eslint/no-explicit-any
    render?: (value: any, row: T) => ReactNode;
    className?: string;
    cellClassName?: string;
  })[];
  data: T[];
  renderFooter?: ReactNode;
  classNameHead?: string;
  classNameBody?: string;
  classNameFooter?: string;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const DataTable = <T extends Record<string, any>>(
  props: TableCustomProps<T>,
) => {
  const {
    columns,
    data,
    renderFooter,
    classNameHead,
    classNameBody,
    classNameFooter,
  } = props;

  return (
    <TableCustom
      tableRowHeader={
        <TableRow className={classNameHead}>
          {columns.map((col, index) => (
            <TableHead
              key={`${col.value}_${index}`}
              className="p-6 text-center text-base font-medium"
            >
              {col.title}
            </TableHead>
          ))}
        </TableRow>
      }
      tableRowBody={
        <>
          {data.map((row, rowIndex) => (
            <TableRow key={`${row.id}_${rowIndex}`} className={classNameBody}>
              {columns.map((col, index) => (
                <TableCell
                  key={`${col.value}_${index}`}
                  className={cn(col.cellClassName, "p-6 text-center")}
                >
                  {col.render
                    ? col.render(row[col.value], row)
                    : row[col.value]}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </>
      }
      tableFooter={
        <>
          <TableFooter className={classNameFooter}>
            <TableRow>
              <TableCell colSpan={columns.length} className="w-full">
                {renderFooter}
              </TableCell>
            </TableRow>
          </TableFooter>
        </>
      }
    />
  );
};
