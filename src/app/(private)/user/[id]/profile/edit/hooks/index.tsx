import { zodResolver } from "@hookform/resolvers/zod";
import { getDate, getMonth, getYear } from "date-fns";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { handleAxiosError } from "@/helpers/axios";
import { putUserInfo } from "@/services/user/userHandlers";
import { UserInfoPayLoad } from "@/types/user/user.payload";

import {
  editProfileDefaultValues,
  EditProfileFormDTO,
  useProfileViewForm,
} from "../../hooks/useProfileViewForm";
import { editProfileFormSchema } from "../validationSchema";

export const useEditProfile = () => {
  const { userDetailData } = useProfileViewForm();

  const form = useForm<EditProfileFormDTO>({
    resolver: zodResolver(editProfileFormSchema),
    mode: "onChange",
    defaultValues: editProfileDefaultValues,
  });

  const { setValue, getValues } = form;

  useEffect(() => {
    if (userDetailData.user.id) {
      const user = userDetailData.user;
      const convertBirthdate = new Date(String(user.birthdate));

      setValue("firstName", user.firstName ?? "");
      setValue("lastName", user.lastName ?? "");
      setValue("username", user.username);
      setValue("email", user.email);
      setValue("country", user.country ?? "VN");
      setValue("dateOfBirth.day", String(getDate(convertBirthdate)));
      setValue("dateOfBirth.month", String(getMonth(convertBirthdate) + 1));
      setValue("dateOfBirth.year", String(getYear(convertBirthdate)));
    }
  }, [userDetailData, setValue]);

  const onSubmit = async () => {
    console.log("Submit button was clicked. Form is valid.");
    const { firstName, lastName, dateOfBirth, country } = getValues();

    const dataFormPayload: UserInfoPayLoad = {
      firstName,
      lastName,
      birthdate: `${dateOfBirth.year}-${dateOfBirth.month}-${dateOfBirth.day}`,
      country,
    };

    try {
      const response = await putUserInfo(
        userDetailData.user.id,
        dataFormPayload,
      );
      console.log(response);
      if (!response.success) {
        toast.error(response.message || "Failed to update user!");
        return;
      }
      toast.success("Information updated successfully!");
    } catch (error) {
      const errorMessage = handleAxiosError(error);
      toast.error(errorMessage);
    }
  };

  return { form, onSubmit };
};
