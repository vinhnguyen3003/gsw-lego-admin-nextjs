import { useEffect, useState } from "react";
import { toast } from "sonner";

import { handleAxiosError } from "@/helpers/axios";
import { getTagDetail } from "@/services/tag/tagHandlers";
import { TagType } from "@/types/tags/tag.type";

const defaultTagDetail: TagType = {
  _id: "",
  categoryIds: [],
  metadata: {
    i18n: {
      en: "",
      vi: "",
    },
  },
  name: "",
};

export const useGetTagDetail = (tagId: string) => {
  const [tagDetail, setTagDetail] = useState<TagType>(defaultTagDetail);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getTagDetail(tagId);

        if (!response.success) {
          toast.error(response.message || "Failed to load tag detail");
          return;
        }
        console.log(response);
        setTagDetail(response.data);
      } catch (error) {
        const errorMessage = handleAxiosError(error);
        toast.error(errorMessage);
      }
    };

    fetchData();
  }, [tagId]);

  return { tagDetail };
};
