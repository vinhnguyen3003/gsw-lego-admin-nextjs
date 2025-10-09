import { zodResolver } from "@hookform/resolvers/zod";
import { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import slugify from "slugify";
import { toast } from "sonner";

import { handleAxiosError } from "@/helpers/axios";
import { updateItemById } from "@/services/items/itemsHandlers";
import { ResponseItemType } from "@/types/items/items.type";

import { useGetCategoryOptions } from "../../tag/hooks/useGetCategoryOptions";
import { ConfigItemContext } from "../contexts/config-item/config-item.context";
import {
  replaceImageEditing,
  replaceImageFromFolderName,
} from "../helpers/array";
import { uploadCharacterImages } from "../helpers/file";
import { characterPartSchema } from "../validationSchema";
import {
  characterPartItemDefaultValue,
  CharacterPartItemFormPayload,
} from "./useCreateConfigItem";
import { useGetTagOptions } from "./useGetTagOption";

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

    dispatch({
      type: "SET_SELECTED_CHARACTER_PARTS",
      payload: {
        ...state,
        selectedCharacterParts,
      },
    });

    dispatch({
      type: "SET_UPLOAD_EDIT",
      payload: {
        ...state,
        uploadCharacterFile: {
          ...state.uploadCharacterFile,
          displayEdit: [
            `images/build-your-figs${selectedCharacterParts.image.display}`,
          ],
          thumbnailEdit: [
            `images/build-your-figs${selectedCharacterParts.image.thumbnail}`,
          ],
        },
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCharacterParts, setValue]);

  useEffect(() => {
    if (categoryId && categoryId !== selectedCharacterParts.categoryId) {
      setValue("tagId", "");
    }
  }, [categoryId, setValue, selectedCharacterParts.categoryId]);

  const handleImageList = async () => {
    const { thumbnailFile, displayFile, thumbnailEdit, displayEdit } =
      state.uploadCharacterFile;

    const needUploadThumbnail = thumbnailFile.length > 0;
    const needUploadDisplay = displayFile.length > 0;

    // Case 1: user doesn't upload
    if (!needUploadThumbnail && !needUploadDisplay) {
      return {
        thumbnailImages: replaceImageEditing(thumbnailEdit),
        displayImages: replaceImageEditing(displayEdit),
      };
    }

    // Case 2: User uploads at least 1 new image
    const findCategory = categoryList.rows.find(
      (category) => category._id === categoryId,
    );

    if (!findCategory) return;

    const { thumbnailImageList, displayImageList } =
      await uploadCharacterImages(
        needUploadThumbnail ? thumbnailFile : [],
        needUploadDisplay ? displayFile : [],
        findCategory.name,
      );

    if (thumbnailImageList.length > 0 && displayImageList.length > 0)
      return {
        thumbnailImages: replaceImageFromFolderName(
          thumbnailImageList,
          findCategory.name,
        ),
        displayImages: replaceImageFromFolderName(
          displayImageList,
          findCategory.name,
        ),
      };

    if (thumbnailImageList.length > 0)
      return {
        thumbnailImages: replaceImageFromFolderName(
          thumbnailImageList,
          findCategory.name,
        ),
        displayImages: replaceImageEditing(displayEdit),
      };

    return {
      thumbnailImages: replaceImageEditing(thumbnailEdit),
      displayImages: replaceImageFromFolderName(
        displayImageList,
        findCategory.name,
      ),
    };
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

      const editImages = await handleImageList();

      if (!editImages) return;

      const { displayImages, thumbnailImages } = editImages;

      const response = await updateItemById(selectedCharacterParts._id, {
        categoryId,
        i18n: {
          en: englishName,
          vi: "",
        },
        image: {
          display: displayImages[0],
          thumbnail: thumbnailImages[0],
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

  return {
    form,
    onSubmit,
    categoryOptions,
    tagOptions,
    isLoadingSubmit,
  };
};
