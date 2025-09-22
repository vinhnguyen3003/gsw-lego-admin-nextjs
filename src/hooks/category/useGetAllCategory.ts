import { useEffect, useState } from "react";
import { toast } from "sonner";

import { DEFAULT_PAGINATION_RESPONSE } from "@/constants/common";
import { handleAxiosError } from "@/helpers/axios";
import { getAllCategory } from "@/services/category/categoryHandlers";
import { GetAllCategoryResponse } from "@/types/category/category.response";

export const useGetAllCategory = () => {
  const [categoryList, setCategoryList] = useState<GetAllCategoryResponse>(
    DEFAULT_PAGINATION_RESPONSE,
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getAllCategory();

        if (!response.success) {
          toast.error("Failed to load characters!");
          return;
        }

        setCategoryList(response.data);
      } catch (error) {
        const errorMessage = handleAxiosError(error);
        toast.error(errorMessage);
      }
    };

    fetchData();
  }, []);

  return { categoryList };
};
