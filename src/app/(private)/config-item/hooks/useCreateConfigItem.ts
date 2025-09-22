import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import slugify from "slugify";
import { toast } from "sonner";

import { STATIC_ALI_OSS_DOMAIN } from "@/constants/common";
import { handleAliUpload } from "@/helpers/ali-oss";
import { handleAxiosError } from "@/helpers/axios";
import { createItem } from "@/services/items/itemsHandlers";

import { useGetCategoryOptions } from "../../tag/hooks/useGetCategoryOptions";
import { characterPartSchema } from "../validationSchema";
import { useGetTagOptions } from "./useGetTagOption";
import { useUploadWithPreview } from "./useUploadWithPreview";

export interface TagFormPayLoad {
  categoryId: string;
  i18n: {
    en: string;
    vi: string;
  };
}

export interface CharacterPartItemFormPayload {
  categoryId: string;
  tagId: string;
  i18n: {
    en: string;
    // vi: string;
  };
}

export const characterPartItemDefaultValue: CharacterPartItemFormPayload = {
  categoryId: "",
  i18n: {
    en: "",
    // vi: "",
  },
  tagId: "",
};

export const useCreateConfigItem = (
  fetchData: () => Promise<void>,
  onClose: () => void,
) => {
  const [isLoadingSubmit, setIsLoadingSubmit] = useState<boolean>(false);

  const form = useForm<CharacterPartItemFormPayload>({
    resolver: zodResolver(characterPartSchema),
    mode: "onChange",
    defaultValues: characterPartItemDefaultValue,
  });

  const {
    fileData,
    handleActionImage,
    imageRef,
    onChangeFileInput,
    onRemoveImage,
    preview,
    setFileData,
    setPreview,
  } = useUploadWithPreview();

  const { watch, setValue, reset } = form;

  const categoryId = watch("categoryId");

  const { categoryOptions, categoryList } = useGetCategoryOptions();

  const { tagOptions } = useGetTagOptions(categoryId);

  useEffect(() => {
    setValue("tagId", "");
  }, [categoryId, setValue]);

  const onSubmit = async (data: CharacterPartItemFormPayload) => {
    try {
      setIsLoadingSubmit(true);
      const {
        categoryId,
        // i18n: { en: englishName, vi: vietnameseName },
        i18n: { en: englishName },
        tagId,
      } = data;

      const imageList = await handleUrlImage();

      if (!imageList || imageList.length <= 0) {
        toast.error("Please upload an image");
        return;
      }

      const replaceImage = imageList.map((image: string) =>
        image.replace(
          `${STATIC_ALI_OSS_DOMAIN}/assets/images/build-your-figs`,
          "",
        ),
      );

      const response = await createItem({
        categoryId,
        i18n: {
          en: englishName,
          vi: "",
        },
        image: {
          display: replaceImage[0],
          thumbnail: replaceImage[0],
        },
        name: slugify(englishName),
        tagIds: [tagId],
      });

      if (!response.success) {
        toast.error(response.message);
        return;
      }

      toast.success("Upload image ");

      reset();
      setPreview([]);
      setFileData([]);
      fetchData();
      onClose();
      toast.success("Creating tag success!!");
    } catch (error) {
      const errorMessage = handleAxiosError(error);
      toast.error(errorMessage);
    } finally {
      setIsLoadingSubmit(false);
    }
  };

  const handleUrlImage = async () => {
    if (fileData.length === 0) return [];

    const findCategory = categoryList.rows.find(
      (category) => category._id === categoryId,
    );

    if (!findCategory) return;

    const urlImage = await handleAliUpload(
      fileData,
      "characterPartImage",
      "character-part-image",
      findCategory.name,
    );

    const imageList = urlImage?.map((item) => item.url);

    return imageList;
  };

  return {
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
  };
};
