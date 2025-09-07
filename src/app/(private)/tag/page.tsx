"use client";

import { useState } from "react";

import { ButtonCustom } from "@/components/common/form/button";
import { InputSearchWithParams } from "@/components/common/form/input/InputCustom/InputSearch/InputSearchWithParams";
import { SelectRowsPageWithParams } from "@/components/common/form/select/SelectCustom/SelectRowsPage/SelectRowsPageWithParams";
import { DateRangePicker } from "@/components/common/ui/DateRangePicker";
import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { PobBrickPagination } from "@/components/common/ui/PaginationCustom/PodBrickPagination";
import { Column } from "@/components/common/ui/TableCustom/DataTable";
import { PodBrickTable } from "@/components/common/ui/TableCustom/PodBrickTable";

import { AdminHeader } from "../AdminHeader";
import { CreateTag } from "./components/CreateTag";
import { useGetAllTags } from "./hooks";

const columns: Column[] = [
  { title: "Vietnamese Name", value: "vnName" },
  {
    title: "English Name",
    value: "enName",
  },
];

export default function User() {
  const { tagList, fetchData } = useGetAllTags();

  const [isOpenCreateModal, setIsOpenCreateModal] = useState<boolean>(false);

  const tableData = tagList.rows.map((item) => ({
    vnName: item.metadata.i18n.vi,
    enName: item.metadata.i18n.en,
  }));

  const handleToggleCreateModal = () => {
    if (isOpenCreateModal) {
      setIsOpenCreateModal(false);
      return;
    }

    setIsOpenCreateModal(true);
  };
  return (
    <>
      <AdminHeader titlePage="User management" />

      <main>
        <FlexLayout direction="column" gap="gap-8">
          <FlexLayout gap="gap-6" alignItems="center" className="flex-wrap">
            <InputSearchWithParams />
            <DateRangePicker />

            <ButtonCustom
              className="max-w-40"
              onClick={handleToggleCreateModal}
            >
              <p>Add tag</p>
            </ButtonCustom>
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
                    <PobBrickPagination total={tagList.total} />
                  </div>
                </div>
              }
            />
          </div>
        </FlexLayout>
      </main>

      <CreateTag
        isOpen={isOpenCreateModal}
        onClose={handleToggleCreateModal}
        fetchData={fetchData}
      />
    </>
  );
}
