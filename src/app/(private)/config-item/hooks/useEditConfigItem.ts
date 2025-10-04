import { zodResolver } from "@hookform/resolvers/zod";
import { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import slugify from "slugify";
import { toast } from "sonner";

import { STATIC_ALI_OSS_DOMAIN } from "@/constants/common";
import { handleAliUpload } from "@/helpers/ali-oss";
import { handleAxiosError } from "@/helpers/axios";
import { updateItemById } from "@/services/items/itemsHandlers";
import { ResponseItemType } from "@/types/items/items.type";

import { useGetCategoryOptions } from "../../tag/hooks/useGetCategoryOptions";
import { ConfigItemContext } from "../contexts/config-item/config-item.context";
import { characterPartSchema } from "../validationSchema";
import {
  characterPartItemDefaultValue,
  CharacterPartItemFormPayload,
} from "./useCreateConfigItem";
import { useGetTagOptions } from "./useGetTagOption";
import { useUploadWithPreview } from "./useUploadWithPreview";

export const useEditConfigItem = (
  selectedCharacterParts: ResponseItemType,
  fetchData: () => Promise<void>,
  onClose: () => void,
) => {
  const { dispatch, state } = useContext(ConfigItemContext);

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
    if (!selectedCharacterParts._id) return;

    setValue("i18n", {
      en: selectedCharacterParts.metadata.i18n.en,
      // vi: selectedCharacterParts.metadata.i18n.vi,
    });
    setValue("tagId", selectedCharacterParts.tagIds[0]);
    setValue("categoryId", selectedCharacterParts.categoryId);

    setPreview([
      `images/build-your-figs${selectedCharacterParts.image.display}`,
    ]);
  }, [selectedCharacterParts, setValue, setPreview]);

  useEffect(() => {
    if (categoryId && categoryId !== selectedCharacterParts.categoryId) {
      setValue("tagId", "");
    }
  }, [categoryId, setValue, selectedCharacterParts.categoryId]);

  const handleImageList = async () => {
    if (fileData.length === 0) {
      return [selectedCharacterParts.image.display];
    }

    const imageList = await handleUrlImage();
    if (!imageList || imageList.length <= 0) {
      toast.error("Please upload an image");
      return [""];
    }
    const replaceImage = imageList.map((image: string) =>
      image.replace(
        `${STATIC_ALI_OSS_DOMAIN}/assets/images/build-your-figs`,
        "",
      ),
    );

    return replaceImage;
  };

  const onSubmit = async (data: CharacterPartItemFormPayload) => {
    try {
      setIsLoadingSubmit(true);
      const {
        categoryId,
        // i18n: { en: englishName, vi: vietnameseName },
        i18n: { en: englishName },
        tagId,
      } = data;

      const editImage = await handleImageList();

      const response = await updateItemById(selectedCharacterParts._id, {
        categoryId,
        i18n: {
          en: englishName,
          vi: "",
        },
        image: {
          display: editImage[0],
          thumbnail: editImage[0],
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
