import { ButtonCustom } from "@/components/common/form/button";
import { ResponseItemType } from "@/types/items/items.type";

import { useEditConfigItem } from "../../hooks/useEditConfigItem";
import { ConfigItemModal } from "../ConfigItemModal";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  fetchData: () => Promise<void>;
  selectedCharacterParts: ResponseItemType;
}

export const EditConfigItem = (props: Props) => {
  const { isOpen, onClose, fetchData, selectedCharacterParts } = props;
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
  } = useEditConfigItem(selectedCharacterParts, fetchData, onClose);

  return (
    <ConfigItemModal
      isOpen={isOpen}
      onClose={onClose}
      form={form}
      onSubmit={onSubmit}
      categoryOptions={categoryOptions}
      renderButtonForm={
        <ButtonCustom variant="default" disabled={isLoadingSubmit}>
          Update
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
