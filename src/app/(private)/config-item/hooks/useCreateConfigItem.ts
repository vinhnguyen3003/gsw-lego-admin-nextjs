import { zodResolver } from "@hookform/resolvers/zod";
import { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import slugify from "slugify";
import { toast } from "sonner";

import { handleAliUpload } from "@/helpers/ali-oss";
import { handleAxiosError } from "@/helpers/axios";
import { createItem } from "@/services/items/itemsHandlers";

import { useGetCategoryOptions } from "../../tag/hooks/useGetCategoryOptions";
import { FIELD_CHARACTER_ALI_UPLOAD, NAME_CHARACTER_IMAGE } from "../constants";
import { ConfigItemContext } from "../contexts/config-item/config-item.context";
import { replaceImageFromFolderName } from "../helpers/array";
import { characterPartSchema } from "../validationSchema";
import { useGetTagOptions } from "./useGetTagOption";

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
  const { dispatch, state } = useContext(ConfigItemContext);

  const [isLoadingSubmit, setIsLoadingSubmit] = useState<boolean>(false);

  const form = useForm<CharacterPartItemFormPayload>({
    resolver: zodResolver(characterPartSchema),
    mode: "onChange",
    defaultValues: characterPartItemDefaultValue,
  });

  const { watch, setValue, reset } = form;

  const categoryId = watch("categoryId");

  const { categoryOptions, categoryList } = useGetCategoryOptions();

  const { tagOptions } = useGetTagOptions(categoryId);

  useEffect(() => {
    dispatch({
      type: "RESET_DATA",
      payload: state,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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

      const responseImage = await handleUrlImage();

      if (!responseImage) {
        return;
      }

      const { displayImageList, thumbnailImageList, folderName } =
        responseImage;

      if (
        !thumbnailImageList ||
        !displayImageList ||
        thumbnailImageList.length <= 0 ||
        displayImageList.length <= 0
      ) {
        toast.error("Please upload an image");
        return;
      }

      const replaceThumbnailImage = replaceImageFromFolderName(
        thumbnailImageList,
        folderName,
      );

      const replaceDisplayImage = replaceImageFromFolderName(
        displayImageList,
        folderName,
      );

      const response = await createItem({
        categoryId,
        i18n: {
          en: englishName,
          vi: "",
        },
        image: {
          display: replaceDisplayImage[0],
          thumbnail: replaceThumbnailImage[0],
        },
        name: slugify(englishName),
        tagIds: [tagId],
      });

      if (!response.success) {
        toast.error(response.message);
        return;
      }

      toast.success("Upload image ");

      dispatch({
        type: "RESET_DATA",
        payload: state,
      });
      reset();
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
    const findCategory = categoryList.rows.find(
      (category) => category._id === categoryId,
    );

    if (!findCategory) return;

    const { thumbnailFile, displayFile } = state.uploadCharacterFile;

    const [urlImageThumbnail, urlImageDisplay] = await Promise.all([
      handleAliUpload(
        thumbnailFile,
        FIELD_CHARACTER_ALI_UPLOAD,
        NAME_CHARACTER_IMAGE,
        findCategory.name,
      ),
      handleAliUpload(
        displayFile,
        FIELD_CHARACTER_ALI_UPLOAD,
        NAME_CHARACTER_IMAGE,
        findCategory.name,
      ),
    ]);

    const thumbnailImageList = urlImageThumbnail?.map(
      (item) => item.url,
    ) as string[];

    const displayImageList = urlImageDisplay?.map(
      (item) => item.url,
    ) as string[];

    return {
      thumbnailImageList,
      displayImageList,
      folderName: findCategory.name,
    };
  };

  return {
    form,
    onSubmit,
    categoryOptions,
    tagOptions,
    isLoadingSubmit,
  };
};
