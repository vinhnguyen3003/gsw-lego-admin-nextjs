import { useEffect, useState } from "react";
import { toast } from "sonner";

import { DEFAULT_PAGINATION_RESPONSE } from "@/constants/common";
import { handleAxiosError } from "@/helpers/axios";
import { getAllCategories } from "@/services/items/itemsHandlers";
import { GetAllCategoriesResponse } from "@/types/items/items.response";

export const useGetAllCategories = () => {
  const [categories, setCategories] = useState<GetAllCategoriesResponse>(
    DEFAULT_PAGINATION_RESPONSE,
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getAllCategories();

        if (!response.success) {
          toast.error(response.message || "Failed to fetch categories");
          return;
        }

        setCategories(response.data);
      } catch (error) {
        const errorMessage = handleAxiosError(error);
        toast.error(errorMessage);
      }
    };

    fetchData();
  }, []);

  return { categories };
};
