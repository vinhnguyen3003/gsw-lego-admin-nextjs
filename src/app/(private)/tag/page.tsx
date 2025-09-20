"use client";

import { PlusIcon } from "lucide-react";
import { useState } from "react";

import { ButtonCustom } from "@/components/common/form/button";
import { InputSearchWithParams } from "@/components/common/form/input/InputCustom/InputSearch/InputSearchWithParams";
import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { RenderNoData } from "@/components/common/ui/RenderNoData";
import { RowsPageAndPagination } from "@/components/common/ui/RowsPageAndPagination";
import { SkeletonCustom } from "@/components/common/ui/SkeletonCustom";
import { PodBrickTable } from "@/components/common/ui/TableCustom/PodBrickTable";

import { AdminHeader } from "../AdminHeader";
import { CreateTag } from "./components/CreateTag";
import { useGetAllTags } from "./hooks";
import { tagTableColumns } from "./table-columns";

export default function TagPage() {
  const { tagList, fetchData, isLoading } = useGetAllTags();

  const [isOpenCreateModal, setIsOpenCreateModal] = useState<boolean>(false);

  const tableData = tagList.rows.map((item) => ({
    _id: item._id,
    // vnName: item.metadata.i18n.vi,
    enName: item.metadata.i18n.en,
  }));

  const handleToggleCreateModal = () => {
    if (isOpenCreateModal) {
      setIsOpenCreateModal(false);
      return;
    }

    setIsOpenCreateModal(true);
  };

  const renderData = () => {
    if (isLoading) {
      return <SkeletonCustom />;
    }

    if (tagList.rows.length === 0) {
      return <RenderNoData content="No tag data yet" />;
    }

    return (
      <div>
        <PodBrickTable
          headerCustom={<RowsPageAndPagination total={tagList.total} />}
          columns={tagTableColumns(fetchData)}
          data={tableData}
          footerCustom={<RowsPageAndPagination total={tagList.total} />}
        />
      </div>
    );
  };
  return (
    <>
      <AdminHeader titlePage="Tag management" />

      <main>
        <FlexLayout direction="column" gap="gap-8">
          <FlexLayout
            gap="gap-6"
            alignItems="center"
            justifyContent="between"
            className="flex-wrap"
          >
            <InputSearchWithParams />

            <ButtonCustom
              prefixIcon={<PlusIcon />}
              className="w-32"
              onClick={handleToggleCreateModal}
            >
              Add tag
            </ButtonCustom>
          </FlexLayout>

          {renderData()}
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
