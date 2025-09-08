import React, { useState } from "react";
import { toast } from "sonner";

import { ButtonCustom } from "@/components/common/form/button";
import { ConfirmModal } from "@/components/common/ui/Modal/ModalCustom/ConfirmModal";
import { handleAxiosError } from "@/helpers/axios";
import { deleteTag } from "@/services/tag/tagHandlers";
import { TagType } from "@/types/tags/tag.type";

interface ActionDeleteProps {
  row: TagType;
  fetchData: () => Promise<void>;
}

const ActionDelete = ({ row, fetchData }: ActionDeleteProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleDeleteTag = async () => {
    try {
      const response = await deleteTag(row._id);

      if (!response.success) {
        toast.error(response.message || "Failed to delete tag");
        return;
      }

      fetchData();
      setIsOpen(false);
      toast.success("Delete tag success!!");
    } catch (error) {
      const errorMessage = handleAxiosError(error);
      toast.error(errorMessage);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-center">
        <ButtonCustom
          className="bg-danger-100 text-danger-600 hover:bg-danger-200 w-fit cursor-pointer items-center rounded px-4 py-2"
          onClick={() => setIsOpen(true)}
        >
          Delete
        </ButtonCustom>
      </div>

      <ConfirmModal
        titleConfirm="Remove"
        titleModal="Remove tag"
        descriptionModal="Are you sure you want to remove this tag? This action can’t be undone"
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        classNameSubmitWrapper="bg-danger-500 hover:bg-danger-700"
        classNameContent="max-w-[400px] bg-neutral-white"
        classNameTextSubmitWrapper="text-neutral-white"
        onClickConfirm={handleDeleteTag}
        onClickCancel={() => setIsOpen(false)}
      />
    </div>
  );
};

export default ActionDelete;
