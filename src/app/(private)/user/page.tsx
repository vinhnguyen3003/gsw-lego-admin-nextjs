"use client";

import { InputSearch } from "@/components/common/form/input/InputCustom/InputSearch";
import { FlexLayout } from "@/components/common/ui/FlexLayout";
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

export default function User() {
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

  return (
    <>
      <AdminHeader titlePage="User management" />
      <main>
        <FlexLayout direction="column" gap="gap-8">
          <div>
            <InputSearch classNameWrapper="max-w-[640px]" />
          </div>
          <div>
            <PodBrickTable columns={columns} data={data} />
          </div>
        </FlexLayout>
      </main>
    </>
  );
}
