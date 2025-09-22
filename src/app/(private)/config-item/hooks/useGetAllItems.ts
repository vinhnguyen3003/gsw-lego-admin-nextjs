import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

import {
  DEFAULT_PAGE_SIZE,
  DEFAULT_PAGINATION_RESPONSE,
} from "@/constants/common";
import { QUERY_PARAMS } from "@/constants/query";
import { handleAxiosError } from "@/helpers/axios";
import { getAllItems } from "@/services/items/itemsHandlers";
import { GetAllItemsParams } from "@/types/items/items.payload";
import { GetAllItemsResponse } from "@/types/items/items.response";

export const defaultItemValues = {
  _id: "",
  image: {
    thumbnail: "",
    display: "",
  },
  name: "",
  categoryId: "",
  tagIds: [],
  metadata: {
    i18n: {
      en: "",
      vi: "",
    },
  },
};

export const useGetAllItems = (categoryId?: string) => {
  const [items, setItems] = useState<GetAllItemsResponse>(
    DEFAULT_PAGINATION_RESPONSE,
  );

  const [isLoading, setIsLoading] = useState<boolean>(true);

  const searchParams = useSearchParams();

  const fetchData = useCallback(async () => {
    try {
      const queryParams = Object.fromEntries(searchParams.entries());

      const offsetParam = searchParams.get(QUERY_PARAMS.OFFSET);
      const rowsParam = searchParams.get(QUERY_PARAMS.ROWS);

      const offset = offsetParam
        ? (Number(offsetParam) - 1) * (Number(rowsParam) || DEFAULT_PAGE_SIZE)
        : undefined;

      const searchValue: GetAllItemsParams = {
        ...queryParams,
        offset,
        limit: rowsParam ? Number(rowsParam) : undefined,
        categoryId,
      };
      const response = await getAllItems(searchValue);

      if (!response.success) {
        toast.error("Failed to load items!");
        return;
      }

      setItems(response.data);
    } catch (error) {
      const errorMessage = handleAxiosError(error);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [searchParams, categoryId]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { items, fetchData, isLoading };
};
