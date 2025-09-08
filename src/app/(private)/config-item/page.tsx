"use client";
import { PlusIcon } from "lucide-react";
import React, { useState } from "react";
import { toast } from "sonner";

import { ButtonCustom } from "@/components/common/form/button";
import { InputSearch } from "@/components/common/form/input/InputCustom/InputSearch";
import { SelectRowsPageWithParams } from "@/components/common/form/select/SelectCustom/SelectRowsPage/SelectRowsPageWithParams";
import { DateRangePicker } from "@/components/common/ui/DateRangePicker";
import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { ConfirmModal } from "@/components/common/ui/Modal/ModalCustom/ConfirmModal";
import { PobBrickPagination } from "@/components/common/ui/PaginationCustom/PodBrickPagination";
import { handleAxiosError } from "@/helpers/axios";
import { deleteItemById } from "@/services/items/itemsHandlers";
import { ResponseItemType } from "@/types/items/items.type";

import { CreateConfigItem } from "./components/CreateConfigItem";
import { EditConfigItem } from "./components/EditConfigItem";
import ProductCard from "./components/ProductThumbnail/ProductCard";
import { useGetAllItems } from "./hooks/useGetAllItems";

const defaultCharacterPartDetail = {
  _id: "",
  categoryId: "",
  image: {
    display: "",
    thumbnail: "",
  },
  metadata: {
    i18n: {
      en: "",
      vi: "",
    },
  },
  name: "",
  tagIds: [],
};

export default function ConfigItem() {
  const [isOpenCreateModal, setIsOpenCreateModal] = useState<boolean>(false);

  const [isOpenEditModal, setIsOpenEditModal] = useState<boolean>(false);

  const [isOpenDeleteModal, setIsOpenDeleteModal] = useState<boolean>(false);

  const [selectedCharacterParts, setSelectedCharacterParts] =
    useState<ResponseItemType>(defaultCharacterPartDetail);

  const { items, fetchData } = useGetAllItems();

  const handleToggleCreateModal = () => {
    if (isOpenCreateModal) {
      setIsOpenCreateModal(false);
      return;
    }

    setIsOpenCreateModal(true);
  };

  const handleToggleEditModal = () => {
    if (isOpenEditModal) {
      setIsOpenEditModal(false);
      setSelectedCharacterParts(defaultCharacterPartDetail);
      return;
    }

    setIsOpenEditModal(true);
  };

  const handleToggleRemoveModal = () => {
    if (isOpenDeleteModal) {
      setIsOpenDeleteModal(false);
      setSelectedCharacterParts(defaultCharacterPartDetail);
      return;
    }

    setIsOpenDeleteModal(true);
  };

  const handleEditCharacterParts = (characterParts: ResponseItemType) => {
    handleToggleEditModal();

    setSelectedCharacterParts(characterParts);
  };

  const handleRemoveCharacterParts = (characterParts: ResponseItemType) => {
    handleToggleRemoveModal();

    setSelectedCharacterParts(characterParts);
  };

  const handleDeleteItem = async () => {
    try {
      const response = await deleteItemById(selectedCharacterParts._id);

      if (!response.success) {
        toast.error(response.message);
        return;
      }

      toast.success("Removed!");
      fetchData();
      setIsOpenDeleteModal(false);
    } catch (error) {
      const errorMessage = handleAxiosError(error);
      toast.error(errorMessage);
    }
  };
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
              onClick={handleToggleCreateModal}
            >
              Add item
            </ButtonCustom>
          </FlexLayout>

          <FlexLayout className="bg-neutral-white" direction="column">
            <div className="grid grid-cols-1 gap-5 gap-y-12 rounded-xl px-4 py-6 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
              {items.rows.map((characterParts: ResponseItemType) => (
                <ProductCard
                  key={characterParts._id}
                  title={characterParts.metadata.i18n.en}
                  imageUrl={`images/build-your-figs${characterParts.image.thumbnail}`}
                  imageAlt={characterParts.name}
                  classNameImageWrapper="relative h-16 w-16 overflow-hidden sm:h-34 sm:w-full"
                  classNameImage="object-contain"
                  onClickEdit={() => handleEditCharacterParts(characterParts)}
                  onClickRemove={() =>
                    handleRemoveCharacterParts(characterParts)
                  }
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
        </FlexLayout>
      </main>

      {isOpenCreateModal && (
        <CreateConfigItem
          isOpen={isOpenCreateModal}
          onClose={handleToggleCreateModal}
          fetchData={fetchData}
        />
      )}

      {isOpenEditModal && (
        <EditConfigItem
          isOpen={isOpenEditModal}
          onClose={handleToggleEditModal}
          fetchData={fetchData}
          selectedCharacterParts={selectedCharacterParts}
        />
      )}
      <ConfirmModal
        titleConfirm="Remove"
        titleModal="Remove item"
        descriptionModal="Are you sure you want to remove this item? This action can’t be undone"
        isOpen={isOpenDeleteModal}
        onClose={() => setIsOpenDeleteModal(false)}
        classNameSubmitWrapper="bg-danger-500 hover:bg-danger-700"
        classNameContent="max-w-[400px] bg-neutral-white"
        classNameTextSubmitWrapper="text-neutral-white"
        onClickConfirm={() => handleDeleteItem()}
        onClickCancel={() => setIsOpenDeleteModal(false)}
      ></ConfirmModal>
    </>
  );
}
