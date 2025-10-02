import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { handleAxiosError } from "@/helpers/axios";
import { getUserDetail } from "@/services/user/userHandlers";
import { UserDetailResponse } from "@/types/user/user.response";
import { USER_LABEL, USER_STATUS } from "@/types/user/user.type";

const initialValues: UserDetailResponse = {
  user: {
    id: "",
    firstName: "",
    lastName: "",
    birthdate: "",
    username: "",
    email: "",
    status: USER_STATUS.ACTIVE,
    country: "VN",
    location: "",
    label: USER_LABEL.NEW,
    note: "",
    city: "",
  },
};

export const useUserData = () => {
  const [userDetailData, setUserDetailData] =
    useState<UserDetailResponse>(initialValues);
  const { id }: { id: string } = useParams();

  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      try {
        const response = await getUserDetail(id);

        if (!response.success) {
          toast.error(response.message || "Failed to load users");
          return;
        }

        setUserDetailData(response.data);
      } catch (error) {
        const errorMessage = handleAxiosError(error);
        toast.error(errorMessage);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [id]);

  return { userDetailData, isLoading };
};
