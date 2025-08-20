import { Trash2 } from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";

import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { ModalCustom } from "@/components/common/ui/Modal/ModalCustom";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

import EditItemForm from "../EditItemModal/EditItemForm/EditItemForm";
import EditNote from "./EditNoteIcon";

interface ProductThumbnailProps {
  imageUrl?: string;
  imageAlt?: string;
  title: string;
  description?: string;
}

const ProductThumbnail = ({
  imageUrl,
  imageAlt,
  title,
  description,
}: ProductThumbnailProps) => {
  const [selected, setSelected] = useState(false);
  const handleSetSelected = () => {
    setSelected(!selected);
  };
  const [isOpenModal, setIsOpenModal] = useState(false);
  return (
    <>
      <Card
        onClick={handleSetSelected}
        className={`relative cursor-pointer border-0 bg-neutral-100 p-4 ${selected && "border-info-500 bg-info-100 border-[1px]"}`}
      >
        {selected && (
          <div className="absolute top-4 right-4 z-10 flex gap-3 p-2">
            <Button
              className="bg-primary-500 h-8 w-8 cursor-pointer rounded-full"
              onClick={() => setIsOpenModal(true)}
            >
              <EditNote />
            </Button>
            <Button className="bg-danger-500 h-8 w-8 cursor-pointer rounded-full">
              <Trash2 color="white" />
            </Button>
          </div>
        )}
        <FlexLayout direction="column" gap="gap-4">
          {/* <Image src={imageUrl as string} alt={imageAlt as string} /> */}
          <div className="bg-neutral-white h-[200px] rounded-xl">ảnh item</div>
          <FlexLayout direction="column">
            <h3>{title}</h3>
            {/* <h4>{description}</h4> */}
          </FlexLayout>
        </FlexLayout>
      </Card>
      <ModalCustom
        isOpen={isOpenModal}
        onClose={() => setIsOpenModal(false)}
        renderBody={<EditItemForm onClose={() => setIsOpenModal(false)} />}
        classNameContent="w-1/2"
      />
    </>
  );
};

export default ProductThumbnail;
