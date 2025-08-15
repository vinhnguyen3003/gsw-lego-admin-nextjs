import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { editProfileFormSchema } from "../validationSchema";

export interface EditProfileFormDTO {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  username: string;
  email: string;
  location: string;
  country: string;
}

const defaultValues: EditProfileFormDTO = {
  firstName: "",
  lastName: "",
  dateOfBirth: "",
  username: "",
  email: "",
  location: "",
  country: "",
};

export const useEditProfile = () => {
  const form = useForm<EditProfileFormDTO>({
    resolver: zodResolver(editProfileFormSchema),
    mode: "onChange",
    defaultValues,
  });

  const onSubmit = (data: EditProfileFormDTO) => {
    console.log(data);
  };
  return { form, onSubmit };
};
