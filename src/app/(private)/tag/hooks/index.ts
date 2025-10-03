import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

import {
  DEFAULT_PAGE_SIZE,
  DEFAULT_PAGINATION_RESPONSE,
} from "@/constants/common";
import { QUERY_PARAMS } from "@/constants/query";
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

      const offsetParam = searchParams.get(QUERY_PARAMS.OFFSET);
      const rowsParam = searchParams.get(QUERY_PARAMS.ROWS);

      const offset = offsetParam
        ? (Number(offsetParam) - 1) * (Number(rowsParam) || DEFAULT_PAGE_SIZE)
        : undefined;

      const searchValue: GetAllTagsParams = {
        ...queryParams,
        offset,
        limit: rowsParam ? Number(rowsParam) : undefined,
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
