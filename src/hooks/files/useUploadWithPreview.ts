import { ChangeEvent, useRef, useState } from "react";

import { validateImageFiles } from "@/helpers/files";

export const useUploadWithPreview = () => {
  const imageRef = useRef<HTMLInputElement>(null);

  const [preview, setPreview] = useState<string[]>([]);

  const [fileData, setFileData] = useState<File[]>([]);

  const onChangeFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    const fileTarget = e.target.files;

    if (!fileTarget || fileTarget.length === 0) return;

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

  const onRemoveImage = (index: number) => {
    setPreview((prev) => {
      const newPreview = [...prev];
      URL.revokeObjectURL(newPreview[index]);
      newPreview.splice(index, 1);
      return newPreview;
    });

    setFileData((prev) => {
      const newFiles = [...prev];
      newFiles.splice(index, 1);
      return newFiles;
    });
  };

  return {
    imageRef,
    preview,
    fileData,
    onChangeFileInput,
    handleActionImage,
    onRemoveImage,
  };
};
