import { cn } from "@/utils";

import { DataTable, TableCustomProps } from "./DataTable";

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface Props<T> extends TableCustomProps<T> {}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const PodBrickTable = <T extends Record<string, any>>(
  props: Props<T>,
) => {
  const { columns, data, classNameBody, classNameFooter, classNameHead } =
    props;
  return (
    <DataTable
      columns={columns}
      data={data}
      classNameHead={cn(classNameHead, "!border-b-0 bg-neutral-100")}
      classNameBody={cn(classNameBody, "border-neutral-100 bg-white")}
      classNameFooter={cn(classNameFooter, "border-t-neutral-50 bg-white")}
      renderFooter={<div className="w-full bg-white p-6">Pagination</div>}
    />
  );
};
