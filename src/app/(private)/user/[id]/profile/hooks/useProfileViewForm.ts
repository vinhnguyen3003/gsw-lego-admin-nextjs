import { getDate, getMonth, getYear } from "date-fns";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { handleAxiosError } from "@/helpers/axios";

import { useUserData } from "./useUserData";

export interface EditProfileFormDTO {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  // location: string;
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
};

export const useProfileViewForm = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { userDetailData } = useUserData();
  const user = userDetailData.user;

  const form = useForm<EditProfileFormDTO>({
    mode: "onChange",
    defaultValues: editProfileDefaultValues,
  });

  useEffect(() => {
    try {
      const convertBirthdate = new Date(String(user.birthdate));
      const { setValue } = form;

      setValue("firstName", user.firstName ?? "");
      setValue("lastName", user.lastName ?? "");
      setValue("username", user.username);
      setValue("email", user.email);
      setValue("country", user.country ?? "VN");
      setValue("dateOfBirth.day", String(getDate(convertBirthdate)));
      setValue("dateOfBirth.month", String(getMonth(convertBirthdate) + 1));
      setValue("dateOfBirth.year", String(getYear(convertBirthdate)));
    } catch (error) {
      const errorMessage = handleAxiosError(error);
      toast.error(errorMessage);
    }
  }, [userDetailData]);

  const onSubmit = () => {
    router.push(`${pathname}/edit`);
  };
  return { form, onSubmit };
};
