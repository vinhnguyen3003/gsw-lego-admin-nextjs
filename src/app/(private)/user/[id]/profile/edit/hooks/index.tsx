import { zodResolver } from "@hookform/resolvers/zod";
import { format, getDate, getMonth, getYear } from "date-fns";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { FORMAT_DASH_YYYY_MM_DD } from "@/constants/date";
import { handleAxiosError } from "@/helpers/axios";
import { updateUserInfo } from "@/services/user/userHandlers";
import { UserInfoPayLoad } from "@/types/user/user.payload";

import {
  editProfileDefaultValues,
  EditProfileFormDTO,
} from "../../hooks/useProfileViewForm";
import { useUserData } from "../../hooks/useUserData";
import { editProfileFormSchema } from "../validationSchema";

export const useEditProfile = () => {
  const { userDetailData, isLoading } = useUserData();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<EditProfileFormDTO>({
    resolver: zodResolver(editProfileFormSchema),
    mode: "onChange",
    defaultValues: editProfileDefaultValues,
  });

  const { getValues } = form;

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
    setValue("location", user.location ?? "VN");
    setValue("dateOfBirth.day", String(getDate(convertBirthdate)));
    setValue("dateOfBirth.month", String(getMonth(convertBirthdate) + 1));
    setValue("dateOfBirth.year", String(getYear(convertBirthdate)));
  }, [userDetailData, form]);

  const onSubmit = async () => {
    const { firstName, lastName, dateOfBirth, country, location } = getValues();
    const birthdateObject = new Date(
      Number(dateOfBirth.year),
      Number(dateOfBirth.month) - 1,
      Number(dateOfBirth.day),
    );

    const formattedBirthdate = format(birthdateObject, FORMAT_DASH_YYYY_MM_DD);

    const dataFormPayload: UserInfoPayLoad = {
      firstName,
      lastName,
      birthdate: formattedBirthdate,
      country,
      location,
    };

    try {
      setIsSubmitting(true);

      const response = await updateUserInfo(
        userDetailData.user.id,
        dataFormPayload,
      );

      if (!response.success) {
        toast.error(response.message || "Failed to update user!");
        return;
      }

      toast.success("Information updated successfully!");
    } catch (error) {
      const errorMessage = handleAxiosError(error);
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return { form, onSubmit, isLoading, isSubmitting };
};
