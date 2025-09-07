import { useEffect, useState } from "react";
import { toast } from "sonner";

import { handleAxiosError } from "@/helpers/axios";
import { getAllTagsByfilter } from "@/services/items/itemsHandlers";
import { TagType } from "@/types/items/items.type";

export const useGetAllTags = () => {
  const [tags, setTags] = useState<TagType[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getAllTagsByfilter();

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
