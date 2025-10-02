import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { FORMAT_DASH_YYYY_MM_DD } from "@/constants/date";
import { handleAxiosError } from "@/helpers/axios";
import { updateUserInfo } from "@/services/user/userHandlers";
import { UserInfoPayLoad } from "@/types/user/user.payload";
import { USER_LABEL } from "@/types/user/user.type";

import { handleSetBirthday } from "../../helpers/day";
import {
  editProfileDefaultValues,
  EditProfileFormDTO,
} from "../../hooks/useProfileViewForm";
import { useUserData } from "../../hooks/useUserData";
import { editProfileFormSchema } from "../validationSchema";

export const useEditProfile = () => {
  const { userDetailData, isLoading: isLoadingFetch } = useUserData();
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<EditProfileFormDTO>({
    resolver: zodResolver(editProfileFormSchema),
    mode: "onChange",
    defaultValues: editProfileDefaultValues,
  });

  const { getValues } = form;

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

  const onSubmit = async () => {
    const { firstName, lastName, dateOfBirth, country, location, label, city } =
      getValues();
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
      label,
      city,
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
