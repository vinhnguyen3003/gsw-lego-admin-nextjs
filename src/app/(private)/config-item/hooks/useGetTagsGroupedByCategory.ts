import { useEffect, useState } from "react";
import { toast } from "sonner";

import { handleAxiosError } from "@/helpers/axios";
import { getTagsGroupByCategory } from "@/services/items/itemsHandlers";
import { GetTagsGroupByCategoryType } from "@/types/items/items.type";

export const useGetTagsGroupedByCategory = () => {
  const [groupedTags, setGroupedTags] = useState<GetTagsGroupByCategoryType[]>(
    [],
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getTagsGroupByCategory();

        if (!response.success) {
          toast.error(response.message || "Failed to fetch grouped tags");
          return;
        }

        setGroupedTags(response.data);
      } catch (error) {
        const errorMessage = handleAxiosError(error);
        toast.error(errorMessage);
      }
    };

    fetchData();
  }, []);

  return { groupedTags };
};
