"use client";

import { SquarePen, Trash2 } from "lucide-react";
import React, { useState } from "react";
import { toast } from "sonner";

import { ButtonCustom } from "@/components/common/form/button";
import { ModalCustom } from "@/components/common/ui/Modal/ModalCustom";
import { ConfirmModal } from "@/components/common/ui/Modal/ModalCustom/ConfirmModal";
import { Card } from "@/components/ui/Card";
import { handleAxiosError } from "@/helpers/axios";
import { deleteItemById } from "@/services/items/itemsHandlers";
import { cn } from "@/utils";

import EditItemForm from "../EditItemModal/EditItemForm/EditItemForm";
import ThumbnailProduct, { ThumbnailProductProps } from "./ThumbnailProduct";

interface ProductCardProps extends ThumbnailProductProps {
  id: string;
  imageUrl: string;
  imageAlt: string;
  title: string;
  description?: string;
  heightImage?: number;
  widthImage?: number;
  classNameImageWrapper?: string;
  classNameImage?: string;
}

const ProductCard = ({
  id,
  imageUrl,
  imageAlt,
  title,
  description,
  heightImage,
  widthImage,
  classNameImageWrapper,
  classNameImage,
}: ProductCardProps) => {
  const [selected, setSelected] = useState(false);
  const [isOpenEditModal, setIsOpenEditModal] = useState(false);
  const [isOpenDeleteModal, setIsOpenDeleteModal] = useState(false);

  const handleSetSelected = () => {
    setSelected(!selected);
  };

  const handleDeleteItem = async (id: string) => {
    try {
      const response = await deleteItemById(id);

      setIsOpenDeleteModal(false);
      if (!response.success) {
        toast.error("Failed to remove item!");
        return;
      }

      toast.success("Removed!");
    } catch (error) {
      const errorMessage = handleAxiosError(error);
      toast.error(errorMessage);
    }
  };

  return (
    <>
      <Card
        onClick={handleSetSelected}
        className={`group hover:border-info-500 hover:bg-info-100 relative max-w-[236px] cursor-pointer border-transparent bg-neutral-100 p-4 transition-all duration-300 hover:scale-[1.05] hover:border-[1px] ${selected && "border-info-500 bg-info-100 border-[1px]"}`}
      >
        <div
          className={cn(
            "absolute top-4 right-4 z-10 gap-3 p-2",
            selected ? "flex" : "hidden group-hover:flex",
          )}
        >
          <ButtonCustom
            className="bg-primary-500 hover:bg-primary-300 w-8 cursor-pointer rounded-full"
            onClick={() => setIsOpenEditModal(true)}
            height="h-8"
          >
            <SquarePen />
          </ButtonCustom>
          <ButtonCustom
            className="bg-danger-500 hover:bg-danger-400 w-8 cursor-pointer rounded-full"
            onClick={() => setIsOpenDeleteModal(true)}
            height="h-8"
          >
            <Trash2 color="white" />
          </ButtonCustom>
        </div>

        <ThumbnailProduct
          imageUrl={imageUrl}
          imageAlt={imageAlt}
          title={title}
          description={description}
          heightImage={heightImage}
          widthImage={widthImage}
          classNameImageWrapper={classNameImageWrapper}
          classNameImage={classNameImage}
        />
      </Card>

      <ModalCustom
        isOpen={isOpenEditModal}
        titleModal="Edit item"
        onClose={() => setIsOpenEditModal(false)}
        renderBody={
          <EditItemForm onClose={() => setIsOpenEditModal(false)} id={id} />
        }
        classNameContent="bg-white max-w-[600px]"
      />

      <ConfirmModal
        titleConfirm="Remove"
        titleModal="Remove item"
        descriptionModal="Are you sure you want to remove this item? This action can’t be undone"
        isOpen={isOpenDeleteModal}
        onClose={() => setIsOpenDeleteModal(false)}
        classNameSubmitWrapper="bg-danger-500 hover:bg-danger-700"
        classNameContent="max-w-[400px] bg-neutral-white"
        classNameTextSubmitWrapper="text-neutral-white"
        onClickConfirm={() => handleDeleteItem(id)}
        onClickCancel={() => setIsOpenDeleteModal(false)}
      />
    </>
  );
};

export default ProductCard;
