import { useEffect, useState } from "react";

import { CategoryType } from "@/types/category/category.type";
import { OptionType } from "@/types/select";

import { useGetAllTags } from "./useGetAllTags";

export const useGetTagOptions = (categoryId: string) => {
  const [tagOptions, setTagOptions] = useState<OptionType[]>([]);

  const { tags } = useGetAllTags(categoryId);

  useEffect(() => {
    if (!categoryId) return;
    if (tags.rows.length <= 0) return;

    const optionList = tags.rows.map((category: CategoryType) => {
      return {
        value: category._id,
        label: category.metadata.i18n.en,
      };
    });

    setTagOptions(optionList);
  }, [tags.rows, categoryId]);

  return { tagOptions };
};
