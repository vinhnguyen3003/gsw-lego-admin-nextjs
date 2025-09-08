import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import slugify from "slugify";
import { toast } from "sonner";

import { handleAxiosError } from "@/helpers/axios";
import { updateTag } from "@/services/tag/tagHandlers";
import { CreateTagPayload } from "@/types/tags/tag.payload";

import { tagFormSchema } from "../validationSchema";
import { tagDefaultValue, TagFormPayLoad } from "./useCreateTag";
import { useGetCategoryOptions } from "./useGetCategoryOptions";
import { useGetTagDetail } from "./useGetTagDetail";

export const useEditTag = (tagId: string, fetchData: () => Promise<void>) => {
  const { tagDetail } = useGetTagDetail(tagId);

  const form = useForm<TagFormPayLoad>({
    resolver: zodResolver(tagFormSchema),
    mode: "onChange",
    defaultValues: tagDefaultValue,
  });

  const { categoryOptions } = useGetCategoryOptions();

  const { setValue, getValues } = form;

  useEffect(() => {
    if (tagDetail) {
      setValue("categoryId", tagDetail.categoryIds?.[0] || "");
      setValue("i18n.en", tagDetail.metadata?.i18n?.en || "");
      setValue("i18n.vi", tagDetail.metadata?.i18n?.vi || "");
    }
  }, [tagDetail, setValue]);

  const onSubmit = async () => {
    const { categoryId, i18n } = getValues();

    const dataFormPayload: CreateTagPayload = {
      categoryIds: [categoryId],
      name: slugify(i18n.en),
      i18n: {
        en: i18n.en,
        vi: i18n.vi,
      },
    };

    try {
      const response = await updateTag(tagId, dataFormPayload);

      if (!response.success) {
        toast.error(response.message || "Failed to update tag");
        return;
      }

      fetchData();
      toast.success("Update tag success!!");
    } catch (error) {
      const errorMessage = handleAxiosError(error);
      toast.error(errorMessage);
    }
  };

  return { form, onSubmit, categoryOptions };
};
