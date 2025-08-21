"use client";
import React from "react";

import { RowsPageAndPagination } from "@/components/common/ui/RowsPageAndPagination";
import { TableCustomProps } from "@/components/common/ui/TableCustom/DataTable";
import { PodBrickTable } from "@/components/common/ui/TableCustom/PodBrickTable";
import { cn } from "@/utils";

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface Props<T> extends TableCustomProps<T> {}

export const CharacterListTable = <T extends Record<string, unknown>>(
  props: Props<T>,
) => {
  const { columns, data, classNameBody, classNameFooter, classNameHead } =
    props;

  return (
    <PodBrickTable
      columns={columns}
      data={data}
      classNameHead={cn(classNameHead, "!border-b-0 bg-neutral-100")}
      classNameBody={cn(classNameBody, "border-neutral-100 bg-white")}
      classNameFooter={cn(classNameFooter, "border-t-neutral-50 bg-white")}
      renderFooter={<RowsPageAndPagination />}
    />
  );
};

export default CharacterListTable;
