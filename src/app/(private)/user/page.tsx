"use client";

import Link from "next/link";

import { InputSearchWithParams } from "@/components/common/form/input/InputCustom/InputSearch/InputSearchWithParams";
import { SelectRowsPageWithParams } from "@/components/common/form/select/SelectCustom/SelectRowsPage/SelectRowsPageWithParams";
import { DateRangePicker } from "@/components/common/ui/DateRangePicker";
import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { PobBrickPagination } from "@/components/common/ui/PaginationCustom/PodBrickPagination";
import { Column } from "@/components/common/ui/TableCustom/DataTable";
import { PodBrickTable } from "@/components/common/ui/TableCustom/PodBrickTable";
import { USER_STATUS } from "@/types/user/user.type";

import { AdminHeader } from "../AdminHeader";
import { useGetAllUser } from "./hooks";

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
    value: "",
    render: (_, row: { id: string; status: USER_STATUS }) => (
      <div className="flex items-center gap-2 text-base font-semibold">
        <Link className="underline" href={`/user/${row.id}/profile`}>
          View Profile
        </Link>
        <span>|</span>
        <Link
          className={
            row.status === USER_STATUS.SUSPENDED
              ? "text-success-700 font-semibold"
              : "text-danger-500 font-semibold"
          }
          href={`/user/${row.id}/ban-account`}
        >
          {row.status === USER_STATUS.SUSPENDED
            ? "UnBan Account"
            : "Ban Account"}
        </Link>
      </div>
    ),
  },
];

export default function User() {
  const { userData } = useGetAllUser();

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
