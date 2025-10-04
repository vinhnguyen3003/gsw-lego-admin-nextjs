import { Label } from "@radix-ui/react-dropdown-menu";
import { useContext, useEffect } from "react";

import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { useUploadWithPreview } from "@/hooks/files/useUploadWithPreview";

import { ConfigItemContext } from "../../../contexts/config-item/config-item.context";
import InputImageZone from "..";

export const UploadDisplay = () => {
  const { state, dispatch } = useContext(ConfigItemContext);

  const {
    fileData,
    handleActionImage,
    imageRef,
    onChangeFileInput,
    onRemoveImage,
    preview,
  } = useUploadWithPreview();

  useEffect(() => {
    if (fileData.length === 0) return;

    dispatch({
      type: "SET_UPLOAD_DISPLAY",
      payload: {
        ...state,
        uploadCharacterFile: {
          ...state.uploadCharacterFile,
          displayFile: fileData,
        },
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fileData, dispatch]);

  const handleRenderPreviewImage = () => {
    if (preview.length > 0) {
      return preview;
    }

    if (state.selectedCharacterParts._id) {
      return state.uploadCharacterFile.displayEdit;
    }

    return [];
  };
  return (
    <FlexLayout direction="column" gap="gap-4">
      <Label className="text-base font-semibold">Upload display</Label>
      <InputImageZone
        handleActionImage={handleActionImage}
        onChangeFileInput={onChangeFileInput}
        onRemoveImage={onRemoveImage}
        preview={handleRenderPreviewImage()}
        imageRef={imageRef}
      />
    </FlexLayout>
  );
};
