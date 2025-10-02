import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { USER_LABEL } from "@/types/user/user.type";

import { handleSetBirthday } from "../helpers/day";
import { useUserData } from "./useUserData";

export interface EditProfileFormDTO {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  location: string;
  country: string;
  dateOfBirth: {
    day: string;
    month: string;
    year: string;
  };
  label: string;
  city: string;
}

export const editProfileDefaultValues: EditProfileFormDTO = {
  firstName: "",
  lastName: "",
  dateOfBirth: {
    day: "",
    month: "",
    year: "",
  },
  username: "",
  email: "",
  country: "VN",
  location: "",
  label: USER_LABEL.NEW,
  city: "",
};

export const useProfileViewForm = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { userDetailData, isLoading: isLoadingFetch } = useUserData();

  const [isLoading, setIsLoading] = useState<boolean>(true);

  const form = useForm<EditProfileFormDTO>({
    mode: "onChange",
    defaultValues: editProfileDefaultValues,
  });

  useEffect(() => {
    if (isLoadingFetch) return;
    if (!userDetailData.user.id) return;

    const user = userDetailData.user;

    const { setValue } = form;

    setValue("firstName", user.firstName ?? "");
    setValue("lastName", user.lastName ?? "");
    setValue("username", user.username);
    setValue("email", user.email);
    setValue("country", user.country ?? "VN");
    setValue("location", user.location ?? "");
    setValue("label", user.label ?? USER_LABEL.NEW);
    setValue("city", user.city ?? "");

    handleSetBirthday(user.birthdate || "", setValue);

    setIsLoading(false);
  }, [userDetailData, form, isLoadingFetch]);

  const onSubmit = () => {
    router.push(`${pathname}/edit`);
  };
  return { form, onSubmit, isLoading };
};
