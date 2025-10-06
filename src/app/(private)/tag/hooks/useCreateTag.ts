import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import slugify from "slugify";
import { toast } from "sonner";

import { handleAxiosError } from "@/helpers/axios";
import { createTag } from "@/services/tag/tagHandlers";

import { tagFormSchema } from "../validationSchema";
import { useGetCategoryOptions } from "./useGetCategoryOptions";

export interface TagFormPayLoad {
  categoryId: string;
  i18n: {
    en: string;
    // vi: string;
  };
}

export const tagDefaultValue: TagFormPayLoad = {
  categoryId: "",
  i18n: {
    en: "",
    // vi: "",
  },
};

export const useCreateTag = (
  fetchData: () => Promise<void>,
  onClose: () => void,
) => {
  const form = useForm<TagFormPayLoad>({
    resolver: zodResolver(tagFormSchema),
    mode: "onChange",
    defaultValues: tagDefaultValue,
  });

  const { categoryOptions } = useGetCategoryOptions();

  const onSubmit = async (data: TagFormPayLoad) => {
    try {
      const {
        categoryId,
        // i18n: { en: englishName, vi: vietnameseName },
        i18n: { en: englishName },
      } = data;

      const response = await createTag({
        categoryIds: [categoryId],
        name: slugify(englishName),
        i18n: {
          vi: "",
          en: englishName,
        },
      });

      if (!response.success) {
        toast.error(response.message);
        return;
      }

      const { reset } = form;

      reset();
      onClose();
      fetchData();
      toast.success("Creating tag success!!");
    } catch (error) {
      const errorMessage = handleAxiosError(error);
      toast.error(errorMessage);
    }
  };

  return { form, onSubmit, categoryOptions };
};
