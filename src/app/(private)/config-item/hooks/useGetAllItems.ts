import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { handleAxiosError } from "@/helpers/axios";
import { getAllItems } from "@/services/items/itemsHandlers";
import { GetAllItemsParams } from "@/types/items/items.payload";
import { ResponseItemType } from "@/types/items/items.type";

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
  const [items, setItems] = useState<ResponseItemType[]>([]);
  const searchParams = useSearchParams();

  console.log(items);

  useEffect(() => {
    const fetchData = async () => {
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

        setItems(response.data.rows);
      } catch (error) {
        const errorMessage = handleAxiosError(error);
        toast.error(errorMessage);
      }
    };

    fetchData();
  }, [searchParams]);

  return { items };
};
