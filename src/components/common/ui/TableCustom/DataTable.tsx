/* eslint-disable @typescript-eslint/no-explicit-any */
import { ReactNode } from "react";

import {
  TableCell,
  TableFooter,
  TableHead,
  TableRow,
} from "@/components/ui/Table";
import { cn } from "@/utils";

import { TableCustom } from ".";
import { getValueByPath } from "./helpers";

export interface Column<T = any> {
  title: string;
  value: string;
  className?: string;
  cellClassName?: string;
  headClassName?: string;
  // eslint-disable-next-line no-unused-vars
  render?: (value: any, row: T) => ReactNode;
  renderHeadCustom?: ReactNode;
}

export interface TableCustomProps<T> {
  columns: Column<T>[];
  data: T[];
  renderFooter?: ReactNode;
  classNameHead?: string;
  classNameCellHeader?: string;
  classNameBody?: string;
  classNameFooter?: string;
  classNameTableWrapper?: string;
  headerCustom?: ReactNode;
  footerCustom?: ReactNode;
}

export const DataTable = <T extends Record<string, any>>(
  props: TableCustomProps<T>,
) => {
  const {
    columns,
    data,
    renderFooter,
    classNameHead,
    classNameCellHeader,
    classNameBody,
    classNameFooter,
    classNameTableWrapper,
    headerCustom,
    footerCustom,
  } = props;

  return (
    <TableCustom
      headerCustom={headerCustom}
      footerCustom={footerCustom}
      classNameTableWrapper={classNameTableWrapper}
      tableRowHeader={
        <TableRow className={classNameHead}>
          {columns.map((col, index) => (
            <TableHead
              key={`${col.value}_${index}`}
              className={cn(
                "p-6 text-center text-base font-medium",
                classNameCellHeader,
                col.headClassName,
              )}
            >
              {col.renderHeadCustom ? col.renderHeadCustom : col.title}
            </TableHead>
          ))}
        </TableRow>
      }
      tableRowBody={
        <>
          {data.map((row, rowIndex) => (
            <TableRow key={`${row.id}_${rowIndex}`} className={classNameBody}>
              {columns.map((col, index) => {
                const value = getValueByPath(row, col.value);

                return (
                  <TableCell
                    key={`${col.value}_${index}`}
                    className={cn("p-6 text-center", col.cellClassName)}
                  >
                    {col.render ? col.render(value, row) : value}
                  </TableCell>
                );
              })}
            </TableRow>
          ))}
        </>
      }
      tableFooter={
        <>
          {renderFooter && (
            <TableFooter className={classNameFooter}>
              <TableRow>
                <TableCell colSpan={columns.length} className="w-full">
                  {renderFooter}
                </TableCell>
              </TableRow>
            </TableFooter>
          )}
        </>
      }
    />
  );
};
