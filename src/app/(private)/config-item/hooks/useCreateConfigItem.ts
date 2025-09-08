import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { handleAxiosError } from "@/helpers/axios";

import { useGetCategoryOptions } from "../../tag/hooks/useGetCategoryOptions";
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
    vi: string;
  };
}

export const characterPartItemDefaultValue: CharacterPartItemFormPayload = {
  categoryId: "",
  i18n: {
    en: "",
    vi: "",
  },
  tagId: "",
};

export const useCreateConfigItem = (fetchData: () => Promise<void>) => {
  const form = useForm<CharacterPartItemFormPayload>({
    resolver: zodResolver(characterPartSchema),
    mode: "onChange",
    defaultValues: characterPartItemDefaultValue,
  });

  const { watch, setValue } = form;

  const categoryId = watch("categoryId");

  const { categoryOptions } = useGetCategoryOptions();

  const { tagOptions } = useGetTagOptions(categoryId);

  useEffect(() => {
    setValue("tagId", "");
  }, [categoryId, setValue]);

  const onSubmit = async (data: CharacterPartItemFormPayload) => {
    try {
      const {
        categoryId,
        i18n: { en: englishName, vi: vietnameseName },
        tagId,
      } = data;

      // if (!response.success) {
      //   toast.error(response.message);
      //   return;
      // }

      fetchData();
      toast.success("Creating tag success!!");
    } catch (error) {
      const errorMessage = handleAxiosError(error);
      toast.error(errorMessage);
    }
  };

  return { form, onSubmit, categoryOptions, tagOptions };
};
