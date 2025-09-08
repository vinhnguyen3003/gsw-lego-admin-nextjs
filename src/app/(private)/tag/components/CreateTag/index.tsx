import { ButtonCustom } from "@/components/common/form/button";

import { useCreateTag } from "../../hooks/useCreateTag";
import { TagModal } from "../TagModal";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  fetchData: () => Promise<void>;
}

export const CreateTag = (props: Props) => {
  const { isOpen, onClose, fetchData } = props;
  const { form, onSubmit, categoryOptions } = useCreateTag(fetchData, onClose);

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
