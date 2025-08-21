import { SquarePen, Trash2 } from "lucide-react";
import React, { useState } from "react";

import { ButtonCustom } from "@/components/common/form/button";
import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { AdaptiveImage } from "@/components/common/ui/ImageCustom/AdaptiveImage";
import { ModalCustom } from "@/components/common/ui/Modal/ModalCustom";
import { ConfirmModal } from "@/components/common/ui/Modal/ModalCustom/ConfirmModal";
import { Card } from "@/components/ui/Card";
import { cn } from "@/utils";

import EditItemForm from "../EditItemModal/EditItemForm/EditItemForm";

interface ProductThumbnailProps {
  imageUrl: string;
  imageAlt: string;
  title: string;
  description?: string;
  heightImage: number;
  widthImage: number;
  classNameImageWrapper?: string;
}

const ProductThumbnail = ({
  imageUrl,
  imageAlt,
  title,
  description,
  heightImage,
  widthImage,
  classNameImageWrapper,
}: ProductThumbnailProps) => {
  const [selected, setSelected] = useState(false);
  const [isOpenEditModal, setIsOpenEditModal] = useState(false);
  const [isOpenDeleteModal, setIsOpenDeleteModal] = useState(false);

  const handleSetSelected = () => {
    setSelected(!selected);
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
        <FlexLayout direction="column" gap="gap-4">
          <div className={cn("h-full w-full", classNameImageWrapper)}>
            <AdaptiveImage
              src={imageUrl}
              alt={imageAlt}
              width={widthImage}
              height={heightImage}
              className="bg-neutral-white h-auto w-full rounded-xl"
            />
          </div>
          <FlexLayout direction="column">
            <h3>{title}</h3>
            {description && <h4>{description}</h4>}
          </FlexLayout>
        </FlexLayout>
      </Card>

      <ModalCustom
        isOpen={isOpenEditModal}
        titleModal="Edit item"
        onClose={() => setIsOpenEditModal(false)}
        renderBody={<EditItemForm onClose={() => setIsOpenEditModal(false)} />}
        classNameContent="w-1/2 bg-neutral-100"
      />
      <ConfirmModal
        titleConfirm="Remove"
        titleModal="Remove item"
        descriptionModal="Are you sure you want to remove this item? This action can’t be undone"
        isOpen={isOpenDeleteModal}
        onClose={() => setIsOpenDeleteModal(false)}
        classNameSubmitWrapper="bg-danger-500 hover:bg-danger-700"
        classNameContent="w-1/4 bg-neutral-white"
        classNameTextSubmitWrapper="text-neutral-white"
        onClickConfirm={() => setIsOpenDeleteModal(false)}
        onClickCancel={() => setIsOpenDeleteModal(false)}
      />
    </>
  );
};

export default ProductThumbnail;
