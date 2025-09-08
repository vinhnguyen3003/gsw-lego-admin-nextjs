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
import { TagType } from "@/types/tags/tag.type";

import { AdminHeader } from "../AdminHeader";
import { ActionEdit } from "./components/ActionEdit";
import { CreateTag } from "./components/CreateTag";
import { useGetAllTags } from "./hooks";

export default function User() {
  const { tagList, fetchData } = useGetAllTags();

  const [isOpenCreateModal, setIsOpenCreateModal] = useState<boolean>(false);

  const columns: Column[] = [
    { title: "Vietnamese Name", value: "vnName" },
    {
      title: "English Name",
      value: "enName",
    },
    {
      title: "Edit Tag",
      value: "editTag",
      render: (_, row: TagType) => (
        <ActionEdit row={row} fetchData={fetchData} />
      ),
    },
    {
      title: "Delete Tag",
      value: "deleteTag",
      render: () => (
        <div className="flex items-center justify-center">
          <ButtonCustom
            className="bg-danger-100 text-danger-600 hover:bg-danger-200 w-fit cursor-pointer items-center rounded px-4 py-2"
            onClick={() => setIsOpenCreateModal(true)}
          >
            Delete
          </ButtonCustom>
        </div>
      ),
    },
  ];

  const tableData = tagList.rows.map((item) => ({
    _id: item._id,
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
