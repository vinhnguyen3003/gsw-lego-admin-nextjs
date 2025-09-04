"use client";
import React from "react";

import { SelectRowsPageWithParams } from "@/components/common/form/select/SelectCustom/SelectRowsPage/SelectRowsPageWithParams";
import { PobBrickPagination } from "@/components/common/ui/PaginationCustom/PodBrickPagination";
import { TableCustomProps } from "@/components/common/ui/TableCustom/DataTable";
import { PodBrickTable } from "@/components/common/ui/TableCustom/PodBrickTable";
import { cn } from "@/utils";

interface Props<T> extends TableCustomProps<T> {
  total: number;
}

export const CharacterListTable = <T extends Record<string, unknown>>(
  props: Props<T>,
) => {
  const {
    columns,
    data,
    classNameBody,
    classNameFooter,
    classNameHead,
    total,
  } = props;

  return (
    <PodBrickTable
      columns={columns}
      data={data}
      classNameHead={cn(classNameHead, "!border-b-0 bg-neutral-100")}
      classNameBody={cn(classNameBody, "border-neutral-100 bg-white")}
      classNameFooter={cn(classNameFooter, "border-t-neutral-50 bg-white")}
      renderFooter={
        <div className="grid grid-cols-3 px-6 py-10">
          <div className="flex items-center">
            <SelectRowsPageWithParams />
          </div>
          <div className="flex justify-center">
            <PobBrickPagination total={total} />
          </div>
        </div>
      }
    />
  );
};

export default CharacterListTable;
