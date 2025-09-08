import { ButtonCustom } from "@/components/common/form/button";

import { useEditTag } from "../../hooks/useEditTag";
import { TagModal } from "../TagModal";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  tagId: string;
  fetchData: () => Promise<void>;
}

export const EditTag = (props: Props) => {
  const { isOpen, onClose, tagId, fetchData } = props;
  const { form, onSubmit, categoryOptions } = useEditTag(
    tagId,
    fetchData,
    onClose,
  );

  return (
    <TagModal
      isOpen={isOpen}
      onClose={onClose}
      form={form}
      onSubmit={onSubmit}
      categoryOptions={categoryOptions}
      renderButtonForm={<ButtonCustom variant="default">Submit</ButtonCustom>}
    />
  );
};
