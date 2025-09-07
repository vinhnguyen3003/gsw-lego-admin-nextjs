import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

import { DEFAULT_PAGINATION_RESPONSE } from "@/constants/common";
import { handleAxiosError } from "@/helpers/axios";
import { getAllTags } from "@/services/tag/tagHandlers";
import { GetAllTagsResponse } from "@/types/tags/tag.response";
import { GetAllUsersParams } from "@/types/user/user.payload";
import { USER_STATUS } from "@/types/user/user.type";

export const useGetAllTags = () => {
  const [tagList, setTagList] = useState<GetAllTagsResponse>(
    DEFAULT_PAGINATION_RESPONSE,
  );
  const searchParams = useSearchParams();

  const fetchData = useCallback(async () => {
    try {
      const queryParams = Object.fromEntries(searchParams.entries());

      const searchValue: GetAllUsersParams = {
        ...queryParams,
        offset: queryParams.offset ? Number(queryParams.offset) : undefined,
        limit: queryParams.rows ? Number(queryParams.rows) : undefined,
        status: (queryParams.status as USER_STATUS) || undefined,
      };

      const response = await getAllTags(searchValue);

      if (!response.success) {
        toast.error(response.message || "Failed to load users");
        return;
      }

      setTagList({
        ...tagList,
        rows: response.data as any,
      });
    } catch (error) {
      const errorMessage = handleAxiosError(error);
      toast.error(errorMessage);
    }
  }, [searchParams, tagList]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { tagList, fetchData };
};
