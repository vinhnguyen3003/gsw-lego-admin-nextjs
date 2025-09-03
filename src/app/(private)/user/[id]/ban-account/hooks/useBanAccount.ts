import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { handleAxiosError } from "@/helpers/axios";
import { banAccount, unbanAccount } from "@/services/user/userHandlers";
import { BanAccountPayLoad } from "@/types/user/user.payload";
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
  const { userDetailData } = useUserData();
  const [currentStatus, setCurrentStatus] = useState<USER_STATUS>(
    USER_STATUS.ACTIVE,
  );

  const form = useForm<BanAccountFormDTO>({
    resolver: zodResolver(banAccountFormSchema),
    mode: "onChange",
    defaultValues,
  });

  const { setValue } = form;

  useEffect(() => {
    if (!userDetailData.user.id) return;

    const user = userDetailData.user;

    setValue("username", user.username);
    setValue("email", user.email);

    setCurrentStatus(user.status);
  }, [userDetailData, form, setValue]);

  const handleBanAccount = async (dataBanAccountPayLoad: BanAccountPayLoad) => {
    try {
      const response = await banAccount(dataBanAccountPayLoad);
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

  const handleUnbanAccount = async (
    dataUnbanAccountPayLoad: BanAccountPayLoad,
  ) => {
    try {
      const response = await unbanAccount(dataUnbanAccountPayLoad);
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

    const dataBanAccountPayLoad: BanAccountPayLoad = {
      userId: user.id,
      status: USER_STATUS.SUSPENDED,
    };

    const dataUnbanAccountPayLoad: BanAccountPayLoad = {
      userId: user.id,
      status: USER_STATUS.ACTIVE,
    };

    if (currentStatus !== USER_STATUS.SUSPENDED) {
      handleBanAccount(dataBanAccountPayLoad);
    } else {
      handleUnbanAccount(dataUnbanAccountPayLoad);
    }
  };

  return { form, onSubmit, currentStatus };
};
