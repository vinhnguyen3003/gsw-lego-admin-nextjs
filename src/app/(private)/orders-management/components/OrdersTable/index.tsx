"use client";

import { RowsPageAndPagination } from "@/components/common/ui/RowsPageAndPagination";
import { SkeletonCustom } from "@/components/common/ui/SkeletonCustom";
import { PodBrickTable } from "@/components/common/ui/TableCustom/PodBrickTable";

import { useGetOrders } from "../../hooks";
import { orderTableColumns } from "../../table-columns";
import { FilterToolsBar } from "./FilterToolsBar";

export const OrderTable = () => {
  const { orders, isLoading } = useGetOrders();

  if (isLoading) return <SkeletonCustom />;

  return (
    <PodBrickTable
      columns={orderTableColumns}
      data={orders.rows}
      classNameTableWrapper="rounded-none"
      classNameHead="!border-b-0 !bg-info-50"
      classNameCellHeader="text-sm p-4"
      classNameBody="!bg-neutral-white hover:!bg-neutral-50"
      classNameFooter="border-t-neutral-50 bg-neutral-white"
      headerCustom={
        <>
          <RowsPageAndPagination total={orders.total} />
          <FilterToolsBar />
        </>
      }
      footerCustom={<RowsPageAndPagination total={orders.total} />}
    />
  );
};
