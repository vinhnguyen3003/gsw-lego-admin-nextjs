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
  const {
    form,
    onSubmit,
    categoryOptions,
    tagOptions,
    handleActionImage,
    onChangeFileInput,
    onRemoveImage,
    preview,
    imageRef,
    isLoadingSubmit,
  } = useCreateConfigItem(fetchData, onClose);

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
      handleActionImage={handleActionImage}
      onChangeFileInput={onChangeFileInput}
      onRemoveImage={onRemoveImage}
      preview={preview}
      imageRef={imageRef}
    />
  );
};
