import { ReactNode } from "react";

import { cn } from "@/utils";

import { DataTable, TableCustomProps } from "./DataTable";

interface Props<T> extends TableCustomProps<T> {
  renderFooter?: ReactNode;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const PodBrickTable = <T extends Record<string, any>>(
  props: Props<T>,
) => {
  const {
    columns,
    data,
    classNameBody,
    classNameFooter,
    classNameHead,
    classNameCellHeader,
    renderFooter,
    classNameTableWrapper,
    headerCustom,
    footerCustom,
  } = props;

  return (
    <DataTable
      columns={columns}
      data={data}
      classNameHead={cn(classNameHead, "!border-b-0 bg-neutral-100")}
      classNameCellHeader={classNameCellHeader}
      classNameBody={cn(classNameBody, "border-neutral-100 bg-white")}
      classNameFooter={cn(classNameFooter, "border-t-neutral-50 bg-white")}
      renderFooter={renderFooter}
      classNameTableWrapper={classNameTableWrapper}
      headerCustom={headerCustom}
      footerCustom={footerCustom}
    />
  );
};
