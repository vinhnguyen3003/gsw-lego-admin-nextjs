"use client";

import { Label } from "@radix-ui/react-dropdown-menu";
import { useContext, useEffect } from "react";

import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { useUploadWithPreview } from "@/hooks/files/useUploadWithPreview";

import { ConfigItemContext } from "../../../contexts/config-item/config-item.context";
import InputImageZone from "..";

export const UploadThumbnail = () => {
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
      type: "SET_UPLOAD_THUMBNAIL",
      payload: {
        ...state,
        uploadCharacterFile: {
          ...state.uploadCharacterFile,
          thumbnailFile: fileData,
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
      return state.uploadCharacterFile.thumbnailEdit;
    }

    return [];
  };

  return (
    <FlexLayout direction="column" gap="gap-4">
      <Label className="text-base font-semibold">Upload thumbnail</Label>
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
