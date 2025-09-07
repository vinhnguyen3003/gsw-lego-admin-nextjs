import { ButtonCustom } from "@/components/common/form/button";

import { useCreateTag } from "../../hooks/useCreateTag";
import { TagModal } from "../TagModal";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const CreateTag = (props: Props) => {
  const { isOpen, onClose } = props;
  const { form, onSubmit, categoryOptions } = useCreateTag();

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
