import { useState } from "react";

import { ButtonCustom } from "@/components/common/form/button";
import { TagType } from "@/types/tags/tag.type";

import { EditTag } from "../EditTag";

interface ActionEditProps {
  row: TagType;
  fetchData: () => Promise<void>;
}

export const ActionEdit = ({ row, fetchData }: ActionEditProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => setIsOpen((prev) => !prev);

  return (
    <>
      <div className="flex items-center justify-center">
        <ButtonCustom
          className="bg-success-200 text-success-700 hover:bg-success-300 w-fit cursor-pointer rounded px-4 py-2"
          onClick={handleToggle}
        >
          Edit
        </ButtonCustom>
      </div>

      {isOpen && row._id && (
        <EditTag
          isOpen={isOpen}
          onClose={handleToggle}
          tagId={row._id}
          fetchData={fetchData}
        />
      )}
    </>
  );
};
