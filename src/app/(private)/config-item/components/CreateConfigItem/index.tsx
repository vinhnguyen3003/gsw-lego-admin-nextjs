import { ButtonCustom } from "@/components/common/form/button";

import { useCreateConfigItem } from "../../hooks/useCreateConfigItem";
import { ConfigItemModal } from "../ConfigItemModal";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  fetchData: () => Promise<void>;
}

export const CreateConfigItem = (props: Props) => {
  const { isOpen, onClose, fetchData } = props;
  const { form, onSubmit, categoryOptions, tagOptions, isLoadingSubmit } =
    useCreateConfigItem(fetchData, onClose);

  return (
    <ConfigItemModal
      isOpen={isOpen}
      onClose={onClose}
      form={form}
      onSubmit={onSubmit}
      categoryOptions={categoryOptions}
      renderButtonForm={
        <ButtonCustom variant="default" disabled={isLoadingSubmit}>
          Submit
        </ButtonCustom>
      }
      tagOptions={tagOptions}
    />
  );
};
