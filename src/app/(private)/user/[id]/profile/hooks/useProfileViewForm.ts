import { getDate, getMonth, getYear } from "date-fns";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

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

    const convertBirthdate = new Date(String(user.birthdate));

    setValue("firstName", user.firstName ?? "");
    setValue("lastName", user.lastName ?? "");
    setValue("username", user.username);
    setValue("email", user.email);
    setValue("country", user.country ?? "VN");
    setValue("location", user.location ?? "");
    setValue("dateOfBirth.day", String(getDate(convertBirthdate)));
    setValue("dateOfBirth.month", String(getMonth(convertBirthdate) + 1));
    setValue("dateOfBirth.year", String(getYear(convertBirthdate)));
  }, [userDetailData, form]);

  const onSubmit = () => {
    router.push(`${pathname}/edit`);
  };
  return { form, onSubmit, isLoading };
};
