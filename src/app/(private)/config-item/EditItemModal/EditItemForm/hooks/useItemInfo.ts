import { useEffect, useState } from "react";
import { toast } from "sonner";

import { handleAxiosError } from "@/helpers/axios";
import { getItemById } from "@/services/items/itemsHandlers";
import { ResponseItemType } from "@/types/items/items.type";

const defaultResponse = {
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
  createdAt: "",
};

export const useItemIfo = (id: string) => {
  const [itemInfo, setItemInfo] = useState<ResponseItemType>(defaultResponse);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getItemById(id);

        if (!response.success) {
          toast.error("Get item failed");
          return;
        }

        setItemInfo(response.data);
      } catch (error) {
        const errorMessage = handleAxiosError(error);
        toast.error(errorMessage);
      }
    };

    fetchData();
  }, [id]);

  return { itemInfo };
};
