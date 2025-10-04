"use client";
import { PlusIcon } from "lucide-react";
import React, { useState } from "react";
import { toast } from "sonner";

import { ButtonCustom } from "@/components/common/form/button";
import { InputSearchWithParams } from "@/components/common/form/input/InputCustom/InputSearch/InputSearchWithParams";
import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { ConfirmModal } from "@/components/common/ui/Modal/ModalCustom/ConfirmModal";
import { RenderNoData } from "@/components/common/ui/RenderNoData";
import { RowsPageAndPagination } from "@/components/common/ui/RowsPageAndPagination";
import { SkeletonCustom } from "@/components/common/ui/SkeletonCustom";
import { handleAxiosError } from "@/helpers/axios";
import { deleteItemById } from "@/services/items/itemsHandlers";
import { ResponseItemType } from "@/types/items/items.type";

import { CreateConfigItem } from "./components/CreateConfigItem";
import { EditConfigItem } from "./components/EditConfigItem";
import ProductCard from "./components/ProductThumbnail/ProductCard";
import { defaultCharacterPartDetail } from "./constants";
import { ConfigItemContextProvider } from "./contexts/config-item/config-item.context";
import { useGetAllItems } from "./hooks/useGetAllItems";

export default function ConfigItem() {
  const [isOpenCreateModal, setIsOpenCreateModal] = useState<boolean>(false);

  const [isOpenEditModal, setIsOpenEditModal] = useState<boolean>(false);

  const [isOpenDeleteModal, setIsOpenDeleteModal] = useState<boolean>(false);

  const [selectedCharacterParts, setSelectedCharacterParts] =
    useState<ResponseItemType>(defaultCharacterPartDetail);

  const { items, fetchData, isLoading } = useGetAllItems();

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

  const renderData = () => {
    if (isLoading) {
      return <SkeletonCustom />;
    }

    if (items.rows.length === 0) {
      return <RenderNoData content="No character part data yet" />;
    }

    return (
      <>
        <RowsPageAndPagination total={items.total} />
        <FlexLayout className="bg-neutral-white rounded-lg" direction="column">
          <div className="grid grid-cols-1 gap-5 gap-y-12 rounded-xl px-4 py-6 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
            {items.rows.map((characterParts: ResponseItemType) => (
              <ProductCard
                key={characterParts._id}
                title={characterParts.metadata.i18n.en}
                imageUrl={`images/build-your-figs${characterParts.image.thumbnail}`}
                imageAlt={characterParts.name}
                classNameImageWrapper=""
                onClickEdit={() => handleEditCharacterParts(characterParts)}
                onClickRemove={() => handleRemoveCharacterParts(characterParts)}
              />
            ))}
          </div>
        </FlexLayout>
        <RowsPageAndPagination total={items.total} />{" "}
      </>
    );
  };
  return (
    <>
      <FlexLayout direction="column" className="w-full">
        <FlexLayout gap="gap-6" className="flex-between w-full">
          <InputSearchWithParams />

          <div className="flex w-full justify-end">
            <ButtonCustom
              prefixIcon={<PlusIcon />}
              className="w-32"
              onClick={handleToggleCreateModal}
            >
              Add item
            </ButtonCustom>
          </div>
        </FlexLayout>

        {renderData()}
      </FlexLayout>

      <ConfigItemContextProvider>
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
      </ConfigItemContextProvider>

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
      />
    </>
  );
}
