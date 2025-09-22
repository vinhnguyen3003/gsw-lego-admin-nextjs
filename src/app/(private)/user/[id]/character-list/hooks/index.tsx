import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { DEFAULT_PAGINATION_RESPONSE } from "@/constants/common";
import { handleAxiosError } from "@/helpers/axios";
import { getAllCharacterByUserId } from "@/services/user/userHandlers";
import { getAllCharacterByUserIdResponse } from "@/types/user/user.response";

export const useGetCharactersByUserId = () => {
  const [characterItem, setCharacterItem] =
    useState<getAllCharacterByUserIdResponse>(DEFAULT_PAGINATION_RESPONSE);
  const { id }: { id: string } = useParams();

  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      try {
        const response = await getAllCharacterByUserId({ userId: id });

        if (!response.success) {
          toast.error("Failed to load characters!");
          return;
        }

        setCharacterItem(response.data);
      } catch (error) {
        const errorMessage = handleAxiosError(error);
        toast.error(errorMessage);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [id]);

  return { characterItem, isLoading };
};
