import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { DEFAULT_PAGINATION_RESPONSE } from "@/constants/common";
import { handleAxiosError } from "@/helpers/axios";
import { getAllUsers } from "@/services/user/userHandlers";
import { GetAllUsersParams } from "@/types/user/user.payload";
import { GetAllUsersResponse } from "@/types/user/user.response";
import { USER_STATUS } from "@/types/user/user.type";

export const useGetAllUser = () => {
  const [userData, setUserData] = useState<GetAllUsersResponse>(
    DEFAULT_PAGINATION_RESPONSE,
  );
  const searchParams = useSearchParams();

  const fetchData = async () => {
    try {
      const queryParams = Object.fromEntries(searchParams.entries());

      const searchValue: GetAllUsersParams = {
        ...queryParams,
        offset: queryParams.offset ? Number(queryParams.offset) : undefined,
        limit: queryParams.rows ? Number(queryParams.rows) : undefined,
        status: (queryParams.status as USER_STATUS) || undefined,
      };

      const response = await getAllUsers(searchValue);

      if (!response.success) {
        toast.error(response.message || "Failed to load users");
        return;
      } else {
        setUserData(response.data);
        return;
      }
    } catch (error) {
      const errorMessage = handleAxiosError(error);
      setUserData(DEFAULT_PAGINATION_RESPONSE);
      toast.error(errorMessage);
    }
  };

  useEffect(() => {
    fetchData();
  }, [searchParams]);

  return { userData, fetchData };
};
