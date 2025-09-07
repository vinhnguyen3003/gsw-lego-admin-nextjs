import { useEffect, useState } from "react";
import { toast } from "sonner";

import { handleAxiosError } from "@/helpers/axios";
import { getAllTagsByfilter } from "@/services/items/itemsHandlers";
import { GetAllTagsByFilterParams } from "@/types/items/items.payload";
import { GetTagsByFilterType } from "@/types/items/items.type";

export const useGetAllTagsByfilter = (params?: GetAllTagsByFilterParams) => {
  const [tags, setTags] = useState<GetTagsByFilterType[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getAllTagsByfilter(params);

        if (!response.success) {
          toast.error(response.message || "Failed to fetch tags");
          return;
        }

        setTags(response.data);
      } catch (error) {
        const errorMessage = handleAxiosError(error);
        toast.error(errorMessage);
      }
    };

    fetchData();
  }, []);

  return { tags };
};
