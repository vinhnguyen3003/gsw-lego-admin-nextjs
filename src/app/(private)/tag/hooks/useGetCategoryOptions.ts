import { useEffect, useState } from "react";

import { useGetAllCategory } from "@/hooks/category/useGetAllCategory";
import { CategoryType } from "@/types/category/category.type";
import { OptionType } from "@/types/select";

export const useGetCategoryOptions = () => {
  const [categoryOptions, setCategoryOptions] = useState<OptionType[]>([]);

  const { categoryList } = useGetAllCategory();

  useEffect(() => {
    if (categoryList.rows.length <= 0) return;

    const optionList = categoryList.rows.map((category: CategoryType) => {
      return {
        value: category._id,
        label: category.metadata.i18n.en,
      };
    });

    setCategoryOptions(optionList);
  }, [categoryList.rows]);

  return { categoryOptions, categoryList };
};
