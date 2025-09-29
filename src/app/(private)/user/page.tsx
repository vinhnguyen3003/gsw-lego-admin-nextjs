"use client";

import { InputSearchWithParams } from "@/components/common/form/input/InputCustom/InputSearch/InputSearchWithParams";
import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { RowsPageAndPagination } from "@/components/common/ui/RowsPageAndPagination";
import { SkeletonCustom } from "@/components/common/ui/SkeletonCustom";
import { PodBrickTable } from "@/components/common/ui/TableCustom/PodBrickTable";

import { AdminHeader } from "../AdminHeader";
import { useGetAllUser } from "./hooks";
import { userTableColumns } from "./table-columns";

export default function User() {
  const { userData, isLoading } = useGetAllUser();

  const tableData = userData.rows.map((item) => ({
    username: item.user.username,
    email: item.user.email,
    totalCharacters: item.totalCharacters,
    totalOrders: item.totalOrders,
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

          {isLoading ? (
            <SkeletonCustom />
          ) : (
            <div>
              <PodBrickTable
                headerCustom={<RowsPageAndPagination total={userData.total} />}
                columns={userTableColumns}
                data={tableData}
                footerCustom={<RowsPageAndPagination total={userData.total} />}
              />
            </div>
          )}
        </FlexLayout>
      </main>
    </>
  );
}
