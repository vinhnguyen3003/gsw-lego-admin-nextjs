import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import {
  DEFAULT_PAGE_SIZE,
  DEFAULT_PAGINATION_RESPONSE,
} from "@/constants/common";
import { QUERY_PARAMS } from "@/constants/query";
import { handleAxiosError } from "@/helpers/axios";
import { getAllUsers } from "@/services/user/userHandlers";
import { GetAllUsersParams } from "@/types/user/user.payload";
import { GetAllUsersResponse } from "@/types/user/user.response";
import { USER_STATUS } from "@/types/user/user.type";

export const useGetAllUser = () => {
  const [userData, setUserData] = useState<GetAllUsersResponse>(
    DEFAULT_PAGINATION_RESPONSE,
  );

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const searchParams = useSearchParams();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const queryParams = Object.fromEntries(searchParams.entries());

        const offsetParam = searchParams.get(QUERY_PARAMS.OFFSET);
        const rowsParam = searchParams.get(QUERY_PARAMS.ROWS);

        const offset = offsetParam
          ? (Number(offsetParam) - 1) * (Number(rowsParam) || DEFAULT_PAGE_SIZE)
          : undefined;

        const searchValue: GetAllUsersParams = {
          ...queryParams,
          offset,
          limit: rowsParam ? Number(rowsParam) : undefined,
          status: (queryParams.status as USER_STATUS) || undefined,
        };

        const response = await getAllUsers(searchValue);

        if (!response.success) {
          toast.error(response.message || "Failed to load users");
          return;
        }
        setUserData(response.data);
      } catch (error) {
        const errorMessage = handleAxiosError(error);
        toast.error(errorMessage);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [searchParams]);

  return { userData, isLoading };
};
