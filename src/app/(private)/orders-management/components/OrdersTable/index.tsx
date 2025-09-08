"use client";

import { RowsPageAndPagination } from "@/components/common/ui/RowsPageAndPagination";
import { PodBrickTable } from "@/components/common/ui/TableCustom/PodBrickTable";

import { useGetOrders } from "../../hooks";
import { orderTableColumns } from "../../table-columns";
import { FilterToolsBar } from "./FilterToolsBar";

export const OrderTable = () => {
  const { orders } = useGetOrders();

  return (
    <PodBrickTable
      columns={orderTableColumns}
      data={orders.rows}
      classNameTableWrapper="rounded-none"
      classNameHead="!border-b-0 !bg-info-50"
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
