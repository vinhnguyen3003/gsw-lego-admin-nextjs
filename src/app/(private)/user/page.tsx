"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

import { InputSearch } from "@/components/common/form/input/InputCustom/InputSearch";
import { SelectCustom } from "@/components/common/form/select/SelectCustom";
import { SelectRowsPage } from "@/components/common/form/select/SelectCustom/SelectRowsPage";
import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { PobBrickPagination } from "@/components/common/ui/PaginationCustom/PodBrickPagination";
import { RowsPageAndPagination } from "@/components/common/ui/RowsPageAndPagination";
import { Column } from "@/components/common/ui/TableCustom/DataTable";
import { PodBrickTable } from "@/components/common/ui/TableCustom/PodBrickTable";

import { AdminHeader } from "../components/AdminHeader";

const data = [
  {
    username: "dogbiker",
    email: "dogbiker123@gmail.com",
    totalCharacters: "6",
    orderHistory: "6",
    action: "Action",
  },

  {
    username: "dogbiker 2",
    email: "dogbiker123@gmail.com",
    totalCharacters: "6",
    orderHistory: "6",
    action: "Action",
  },

  {
    username: "dogbiker 3",
    email: "dogbiker123@gmail.com",
    totalCharacters: "6",
    orderHistory: "6",
    action: "Action",
  },

  {
    username: "dogbiker 4",
    email: "dogbiker123@gmail.com",
    totalCharacters: "6",
    orderHistory: "6",
    action: "Action",
  },
];

const columns: Column[] = [
  { title: "Username", value: "username" },
  {
    title: "Email",
    value: "email",
  },
  { title: "Total Characters", value: "totalCharacters" },
  {
    title: "Order history",
    value: "orderHistory",
  },
  {
    title: "Action",
    value: "username",
    render: (value: string | number) => (
      <p
        className="text-base font-semibold underline"
        onClick={() => console.log(value)}
      >
        View profile
      </p>
    ),
  },
];

export default function User() {
  const searchParams = useSearchParams();
  const currentPage = searchParams.get("page");

  const [selectRows, setSelectRows] = useState<string>("10");

  return (
    <>
      <AdminHeader titlePage="User management" />
      <main>
        <FlexLayout direction="column" gap="gap-8">
          <div>
            <InputSearch classNameWrapper="max-w-[640px]" />
          </div>
          <div>
            <PodBrickTable
              columns={columns}
              data={data}
              renderFooter={
                <RowsPageAndPagination
                  currentPage={currentPage as string}
                  selectRows={selectRows}
                  setSelectRows={setSelectRows}
                />
              }
            />
          </div>
        </FlexLayout>
      </main>
    </>
  );
}
