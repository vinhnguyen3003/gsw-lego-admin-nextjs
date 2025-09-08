import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

import { DEFAULT_PAGINATION_RESPONSE } from "@/constants/common";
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

export const useGetAllItems = () => {
  const [items, setItems] = useState<GetAllItemsResponse>(
    DEFAULT_PAGINATION_RESPONSE,
  );
  const searchParams = useSearchParams();

  const fetchData = useCallback(async () => {
    try {
      const queryParams = Object.fromEntries(searchParams.entries());

      const searchValue: GetAllItemsParams = {
        ...queryParams,
        offset: queryParams.offset ? Number(queryParams.offset) : undefined,
        limit: queryParams.rows ? Number(queryParams.rows) : undefined,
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
    }
  }, [searchParams]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { items, fetchData };
};
