import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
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
};

export const useProfileViewForm = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { userDetailData, isLoading } = useUserData();

  const form = useForm<EditProfileFormDTO>({
    mode: "onChange",
    defaultValues: editProfileDefaultValues,
  });

  useEffect(() => {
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

    handleSetBirthday(user.birthdate || "", setValue);
  }, [userDetailData, form]);

  const onSubmit = () => {
    router.push(`${pathname}/edit`);
  };
  return { form, onSubmit, isLoading };
};
