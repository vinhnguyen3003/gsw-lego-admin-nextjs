import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { handleAxiosError } from "@/helpers/axios";
import { getAllUsers } from "@/services/user/userHandlers";
import { IAllUsersProps } from "@/types/user/user.payload";
import { IGetAllUserProps } from "@/types/user/user.response";
import { USER_STATUS } from "@/types/user/user.type";

const initData: IGetAllUserProps = {
  rows: [],
  limit: 0,
  offset: 0,
  total: 0,
};

export const useGetAllUser = () => {
  const [userData, setUserData] = useState<IGetAllUserProps>(initData);
  const searchParams = useSearchParams();

  const fetchData = async () => {
    try {
      const queryParams = Object.fromEntries(searchParams.entries());

      const searchValue: IAllUsersProps = {
        ...queryParams,
        offset: queryParams.offset ? Number(queryParams.offset) : undefined,
        limit: queryParams.rows ? Number(queryParams.rows) : undefined,
        status: (queryParams.status as USER_STATUS) || undefined,
      };

      const response = await getAllUsers(searchValue);

      if (response.success) {
        setUserData(response.data);
      } else {
        setUserData(initData);
        toast.error(response.message || "Failed to load users");
      }
    } catch (error) {
      const errorMessage = handleAxiosError(error);
      setUserData(initData);
      toast.error(errorMessage);
    }
  };

  useEffect(() => {
    fetchData();
  }, [searchParams]);

  return { userData, fetchData };
};
