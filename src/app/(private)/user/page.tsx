"use client";

import { useContext, useState } from "react";

import { InputSearchWithParams } from "@/components/common/form/input/InputCustom/InputSearch/InputSearchWithParams";
import { DateRangePicker } from "@/components/common/ui/DateRangePicker";
import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { ConfirmModal } from "@/components/common/ui/Modal/ModalCustom/ConfirmModal";
import { RowsPageAndPagination } from "@/components/common/ui/RowsPageAndPagination";
import { Column } from "@/components/common/ui/TableCustom/DataTable";
import { PodBrickTable } from "@/components/common/ui/TableCustom/PodBrickTable";
import { Button } from "@/components/ui/button";
import { AppContext } from "@/contexts/app/app.context";
import { cn } from "@/utils";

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
  const { state } = useContext(AppContext);

  const [isOpenModal, setIsOpenModal] = useState<boolean>(false);

  console.log(state);

  return (
    <>
      <AdminHeader titlePage="User management" />
      <Button
        onClick={() => {
          setIsOpenModal(true);
        }}
      >
        Submit button
      </Button>

      <ConfirmModal
        isOpen={isOpenModal}
        onClose={() => setIsOpenModal(false)}
        titleModal="Title modal"
        descriptionModal="description modal"
        titleConfirm="Remove"
        titleCancel="Cancel"
        classNameSubmitWrapper={cn("bg-red-500")}
        classNameTextSubmitWrapper={cn("text-white font-semibold text-2xl")}
        classNameTitle="text-4xl"
        classNameDescription="text-lg text-neutral-400"
        classNameContent="max-w-[640px]"
      />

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
              renderFooter={<RowsPageAndPagination />}
            />
          </div>
        </FlexLayout>
      </main>
    </>
  );
}
