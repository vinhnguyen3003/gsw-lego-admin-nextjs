import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

import { DEFAULT_PAGINATION_RESPONSE } from "@/constants/common";
import { handleAxiosError } from "@/helpers/axios";
import { getAllTags } from "@/services/tag/tagHandlers";
import { GetAllTagsParams } from "@/types/tags/tag.payload";
import { GetAllTagsResponse } from "@/types/tags/tag.response";

export const useGetAllTags = () => {
  const [tagList, setTagList] = useState<GetAllTagsResponse>(
    DEFAULT_PAGINATION_RESPONSE,
  );
  const searchParams = useSearchParams();

  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchData = useCallback(async () => {
    try {
      const queryParams = Object.fromEntries(searchParams.entries());

      const searchValue: GetAllTagsParams = {
        ...queryParams,
        offset: queryParams.offset ? Number(queryParams.offset) : undefined,
        limit: queryParams.rows ? Number(queryParams.rows) : undefined,
      };

      const response = await getAllTags(searchValue);

      if (!response.success) {
        toast.error(response.message || "Failed to load users");
        return;
      }

      setTagList(response.data);
    } catch (error) {
      const errorMessage = handleAxiosError(error);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [searchParams]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { tagList, fetchData, isLoading };
};
