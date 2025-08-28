"use client";

import Link from "next/link";
import { useEffect } from "react";

import { InputSearchWithParams } from "@/components/common/form/input/InputCustom/InputSearch/InputSearchWithParams";
import { SelectRowsPageWithParams } from "@/components/common/form/select/SelectCustom/SelectRowsPage/SelectRowsPageWithParams";
import { DateRangePicker } from "@/components/common/ui/DateRangePicker";
import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { PobBrickPagination } from "@/components/common/ui/PaginationCustom/PodBrickPagination";
import { Column } from "@/components/common/ui/TableCustom/DataTable";
import { PodBrickTable } from "@/components/common/ui/TableCustom/PodBrickTable";

import { AdminHeader } from "../AdminHeader";
import { useGetAllUser } from "./hooks";

export default function User() {
  const { userData } = useGetAllUser();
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
      value: "id",
      render: (userId: string) => (
        <Link
          className="text-base font-semibold underline"
          href={`/user/${userId}/profile`}
        >
          View profile
        </Link>
      ),
    },
    {
      title: "Action",
      value: "",
      render: (_, row) => (
        <button
          className="rounded bg-blue-500 px-3 py-1 text-white"
          onClick={() => console.log("Edit row:", row)}
        >
          Edit
        </button>
      ),
    },
  ];

  const tableData = userData.rows.map((item) => ({
    username: item.user.username,
    email: item.user.email,
    totalCharacters: item.totalCharacters,
    orderHistory: "N/A",
    status: item.user.status,
    id: item.user.id,
  }));

  return (
    <>
      <AdminHeader titlePage="User management" />

      <main>
        <FlexLayout direction="column" gap="gap-8">
          <FlexLayout gap="gap-6">
            <InputSearchWithParams />
            <DateRangePicker />
          </FlexLayout>
          <div>
            <PodBrickTable
              columns={columns}
              data={tableData}
              renderFooter={
                <div className="grid grid-cols-3 px-6 py-10">
                  <div className="flex items-center">
                    <SelectRowsPageWithParams />
                  </div>
                  <div className="flex justify-center">
                    <PobBrickPagination total={userData.total} />
                  </div>
                </div>
              }
            />
          </div>
        </FlexLayout>
      </main>
    </>
  );
}
