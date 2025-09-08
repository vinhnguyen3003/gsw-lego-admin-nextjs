import { ChangeEvent, useRef, useState } from "react";
import { toast } from "sonner";

import { validateImageFiles } from "@/helpers/files";

export const useUploadWithPreview = () => {
  const imageRef = useRef<HTMLInputElement>(null);

  const [preview, setPreview] = useState<string[]>([]);

  const [fileData, setFileData] = useState<File[]>([]);

  const onChangeFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    const fileTarget = e.target.files;

    if (!fileTarget || fileTarget.length === 0) return;

    if (fileTarget.length > 1) {
      toast.error("Please upload an image");
      return;
    }

    const fileList = validateImageFiles(fileTarget);

    if (fileList.length <= 0) return;

    const previewList = fileList.map((item) => {
      return URL.createObjectURL(item as Blob);
    });

    setPreview(previewList);

    setFileData(fileList);
  };

  const handleActionImage = () => {
    return imageRef.current && imageRef.current.click();
  };

  const onRemoveImage = (indexRemove: number) => {
    const filterPreview = preview.filter(
      (_, index: number) => index !== indexRemove,
    );

    setPreview(filterPreview);

    const filterFilterData = fileData.filter(
      (_, index: number) => index !== indexRemove,
    );

    setFileData(filterFilterData);
  };

  return {
    imageRef,
    preview,
    fileData,
    setPreview,
    setFileData,
    onChangeFileInput,
    handleActionImage,
    onRemoveImage,
  };
};
