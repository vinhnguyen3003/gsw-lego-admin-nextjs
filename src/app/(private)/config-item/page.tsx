"use client";
import { PlusIcon } from "lucide-react";
import React, { useState } from "react";

import { ButtonCustom } from "@/components/common/form/button";
import { InputSearch } from "@/components/common/form/input/InputCustom/InputSearch";
import { DateRangePicker } from "@/components/common/ui/DateRangePicker";
import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { ModalCustom } from "@/components/common/ui/Modal/ModalCustom";

import AddItemForm from "./AddItemModal/AddItemForm";
import { useGetAllItems } from "./hooks/useGetAllItems";

export default function ConfigItem() {
  const [isOpenAddModal, setIsOpenAddModal] = useState(false);

  const { items } = useGetAllItems();

  return (
    <>
      <main>
        <FlexLayout direction="column" gap="gap-6">
          <FlexLayout gap="gap-6" className="flex-between">
            <InputSearch classNameWrapper="w-auto" />

            <DateRangePicker />
            <ButtonCustom
              prefixIcon={<PlusIcon />}
              className="w-32"
              onClick={() => setIsOpenAddModal(true)}
            >
              Add item
            </ButtonCustom>
          </FlexLayout>

          <div>
            {/* <PodBrickTable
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
            /> */}
          </div>
        </FlexLayout>
      </main>

      <ModalCustom
        isOpen={isOpenAddModal}
        titleModal="Add item"
        onClose={() => setIsOpenAddModal(false)}
        renderBody={<AddItemForm onClose={() => setIsOpenAddModal(false)} />}
        classNameContent="bg-white max-w-[600px]"
      />
    </>
  );
}
