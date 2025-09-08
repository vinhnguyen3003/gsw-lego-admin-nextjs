"use client";

import { SelectRowsPageWithParams } from "@/components/common/form/select/SelectCustom/SelectRowsPage/SelectRowsPageWithParams";
import { PobBrickPagination } from "@/components/common/ui/PaginationCustom/PodBrickPagination";
import { PodBrickTable } from "@/components/common/ui/TableCustom/PodBrickTable";

import { ORDER_HEADERS } from "./columns";
import { MOCK_ORDERS } from "./constants/mock";
import { FilterToolsBar } from "./FilterToolsBar";

export const OrderTable = () => {
  return (
    <PodBrickTable
      columns={ORDER_HEADERS}
      data={MOCK_ORDERS}
      classNameTableWrapper="rounded-none overflow-hidden"
      classNameHead="!border-b-0 !bg-info-50"
      classNameBody="!bg-neutral-white hover:!bg-neutral-50 hover:!scale-[1.03] transition"
      classNameFooter="border-t-neutral-50 bg-neutral-white"
      headerCustom={
        <>
          <FilterToolsBar />
        </>
      }
      footerCustom={
        <div className="grid grid-cols-3 px-6 py-10">
          <div className="flex items-center">
            <SelectRowsPageWithParams />
          </div>
          <div className="flex justify-center">
            <PobBrickPagination total={MOCK_ORDERS.length} />
          </div>
        </div>
      }
    />
  );
};
