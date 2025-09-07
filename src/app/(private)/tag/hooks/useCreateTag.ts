import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { tagFormSchema } from "../validationSchema";
import { useGetCategoryOptions } from "./useGetCategoryOptions";

export interface TagFormPayLoad {
  categoryId: string;
  i18n: {
    en: string;
    vi: string;
  };
}

export const tagDefaultValue: TagFormPayLoad = {
  categoryId: "",
  i18n: {
    en: "",
    vi: "",
  },
};

export const useCreateTag = () => {
  const form = useForm<TagFormPayLoad>({
    resolver: zodResolver(tagFormSchema),
    mode: "onChange",
    defaultValues: tagDefaultValue,
  });

  const { categoryOptions } = useGetCategoryOptions();

  const onSubmit = async (data: TagFormPayLoad) => {
    console.log(data);
  };

  return { form, onSubmit, categoryOptions };
};
