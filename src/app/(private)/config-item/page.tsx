"use client";
import { PlusIcon } from "lucide-react";
import React, { useState } from "react";

import { ButtonCustom } from "@/components/common/form/button";
import { InputSearch } from "@/components/common/form/input/InputCustom/InputSearch";
import { SelectRowsPageWithParams } from "@/components/common/form/select/SelectCustom/SelectRowsPage/SelectRowsPageWithParams";
import { DateRangePicker } from "@/components/common/ui/DateRangePicker";
import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { ModalCustom } from "@/components/common/ui/Modal/ModalCustom";
import { PobBrickPagination } from "@/components/common/ui/PaginationCustom/PodBrickPagination";

import AddItemForm from "./AddItemModal/AddItemForm";
import { useGetAllItems } from "./hooks/useGetAllItems";
import ProductCard from "./ProductThumbnail/ProductCard";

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
            <FlexLayout className="bg-neutral-white" direction="column">
              <div className="grid grid-cols-1 gap-5 gap-y-12 rounded-xl px-4 py-6 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
                {items.rows.map((Card) => (
                  <ProductCard
                    key={Card._id}
                    id={Card._id}
                    title={Card.metadata.i18n.en}
                    imageUrl={`images/build-your-figs${Card.image.thumbnail}`}
                    imageAlt={Card.name}
                    classNameImageWrapper="relative h-16 w-16 overflow-hidden sm:h-34 sm:w-full"
                    classNameImage="object-contain"
                  />
                ))}
              </div>

              <div className="grid grid-cols-3 px-6 py-10">
                <div className="flex items-center">
                  <SelectRowsPageWithParams />
                </div>
                <div className="flex justify-center">
                  <PobBrickPagination total={items.total} />
                </div>
              </div>
            </FlexLayout>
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
