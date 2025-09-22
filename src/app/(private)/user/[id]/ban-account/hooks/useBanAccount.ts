import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { handleAxiosError } from "@/helpers/axios";
import { banAccount, unbanAccount } from "@/services/user/userHandlers";
import { USER_STATUS } from "@/types/user/user.type";

import { useUserData } from "../../profile/hooks/useUserData";
import { banAccountFormSchema } from "../validationSchema";

export interface BanAccountFormDTO {
  username: string;
  email: string;
  isBanAccount: boolean;
}

const defaultValues: BanAccountFormDTO = {
  username: "",
  email: "",
  isBanAccount: false,
};

export const useBanAccount = () => {
  const router = useRouter();
  const { userDetailData, isLoading } = useUserData();
  const [currentStatus, setCurrentStatus] = useState<USER_STATUS>(
    USER_STATUS.ACTIVE,
  );

  const form = useForm<BanAccountFormDTO>({
    resolver: zodResolver(banAccountFormSchema),
    mode: "onChange",
    defaultValues,
  });

  useEffect(() => {
    if (!userDetailData.user.id) return;
    const { setValue } = form;
    const user = userDetailData.user;

    setValue("username", user.username);
    setValue("email", user.email);

    setCurrentStatus(user.status);
  }, [userDetailData, form]);

  const handleBanAccount = async ({
    userId,
    status,
  }: {
    userId: string;
    status: USER_STATUS;
  }) => {
    try {
      const response = await banAccount({ userId, status });
      if (!response.success) {
        toast.error("Can't ban account!");
        return;
      }

      toast.success("Account banned successfully!");
      setCurrentStatus(USER_STATUS.SUSPENDED);
      router.push("/user");
    } catch (error) {
      const errorMessage = handleAxiosError(error);
      toast.error(errorMessage);
    }
  };

  const handleUnbanAccount = async ({
    userId,
    status,
  }: {
    userId: string;
    status: USER_STATUS;
  }) => {
    try {
      const response = await unbanAccount({ userId, status });
      if (!response.success) {
        toast.error("Can't unban account!");
        return;
      }

      toast.success("Account unbanned successfully!");
      setCurrentStatus(USER_STATUS.ACTIVE);
      router.push("/user");
    } catch (error) {
      const errorMessage = handleAxiosError(error);
      toast.error(errorMessage);
    }
  };

  const onSubmit = () => {
    if (!userDetailData.user.id) return;

    const user = userDetailData.user;

    if (currentStatus === USER_STATUS.SUSPENDED) {
      handleUnbanAccount({ userId: user.id, status: USER_STATUS.ACTIVE });
      return;
    }

    handleBanAccount({ userId: user.id, status: USER_STATUS.SUSPENDED });
  };

  return { form, onSubmit, currentStatus, isLoading };
};
