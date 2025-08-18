"use client";

import { useSearchParams } from "next/navigation";
import { useContext, useState } from "react";

import { InputSearch } from "@/components/common/form/input/InputCustom/InputSearch";
import { InputSearchWithParams } from "@/components/common/form/input/InputCustom/InputSearch/InputSearchWithParams";
import { DateRangePicker } from "@/components/common/ui/DateRangePicker";
import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { RowsPageAndPagination } from "@/components/common/ui/RowsPageAndPagination";
import { Column } from "@/components/common/ui/TableCustom/DataTable";
import { PodBrickTable } from "@/components/common/ui/TableCustom/PodBrickTable";
import { AppContext } from "@/contexts/app/app.context";

import { AdminHeader } from "../components/AdminHeader";

const data = [
  {
    username: "dogbiker",
    email: "dogbiker123@gmail.com",
    totalCharacters: "6",
    orderHistory: "6",
    action: "Action",
    leader: { username: "binh", code: "1001203123" },
  },

  {
    username: "dogbiker 2",
    email: "dogbiker123@gmail.com",
    totalCharacters: "6",
    orderHistory: "6",
    action: "Action",
    leader: { username: "khoa", code: "123123" },
  },

  {
    username: "dogbiker 3",
    email: "dogbiker123@gmail.com",
    totalCharacters: "6",
    orderHistory: "6",
    action: "Action",
    leader: { username: "tiet", code: "02302" },
  },

  {
    username: "dogbiker 4",
    email: "dogbiker123@gmail.com",
    totalCharacters: "6",
    orderHistory: "6",
    action: "Action",
    leader: { username: "hau", code: "2323" },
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
    render: (value: string) => (
      <p
        className="text-base font-semibold underline"
        onClick={() => console.log(value)}
      >
        View profile
      </p>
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
  {
    title: "leader",
    value: "leader",
    render: (value) => <p>{value.username}</p>,
  },
];

export default function User() {
  const searchParams = useSearchParams();
  const currentPage = searchParams.get("page");

  const [selectRows, setSelectRows] = useState<string>("10");

  const { state } = useContext(AppContext);

  console.log(state);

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
