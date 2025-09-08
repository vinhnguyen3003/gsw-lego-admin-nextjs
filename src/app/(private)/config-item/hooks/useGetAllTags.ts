import { useEffect, useState } from "react";
import { toast } from "sonner";

import { DEFAULT_PAGINATION_RESPONSE } from "@/constants/common";
import { handleAxiosError } from "@/helpers/axios";
import { getAllTags } from "@/services/tag/tagHandlers";
import { GetAllTagsResponse } from "@/types/tags/tag.response";

export const useGetAllTags = (categoryId: string) => {
  const [tags, setTags] = useState<GetAllTagsResponse>(
    DEFAULT_PAGINATION_RESPONSE,
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getAllTags({
          categoryIds: categoryId,
          limit: 100,
        });

        if (!response.success) {
          toast.error(response.message);
          return;
        }

        setTags(response.data);
      } catch (error) {
        const errorMessage = handleAxiosError(error);
        toast.error(errorMessage);
      }
    };

    fetchData();
  }, [categoryId]);

  return { tags };
};
