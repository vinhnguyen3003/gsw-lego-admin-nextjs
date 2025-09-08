"use client";

import { InputSearchWithParams } from "@/components/common/form/input/InputCustom/InputSearch/InputSearchWithParams";
import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { RowsPageAndPagination } from "@/components/common/ui/RowsPageAndPagination";
import { Column } from "@/components/common/ui/TableCustom/DataTable";
import { PodBrickTable } from "@/components/common/ui/TableCustom/PodBrickTable";

import { AdminHeader } from "../AdminHeader";
import { useGetAllUser } from "./hooks";
import UserInfoAction, { UserType } from "./UserInfoAction";

const columns: Column[] = [
  { title: "Username", value: "username" },
  {
    title: "Email",
    value: "email",
  },
  { title: "Total Characters", value: "totalCharacters" },
  {
    title: "Action",
    value: "",
    render: (_, row: UserType) => <UserInfoAction userInfo={row} />,
  },
];

export default function User() {
  const { userData } = useGetAllUser();

  const tableData = userData.rows.map((item) => ({
    username: item.user.username,
    email: item.user.email,
    totalCharacters: item.totalCharacters,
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
          </FlexLayout>
          <div>
            <PodBrickTable
              headerCustom={<RowsPageAndPagination total={userData.total} />}
              columns={columns}
              data={tableData}
              footerCustom={<RowsPageAndPagination total={userData.total} />}
            />
          </div>
        </FlexLayout>
      </main>
    </>
  );
}
