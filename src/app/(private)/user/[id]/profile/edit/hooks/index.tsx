import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import {
  editProfileDefaultValues,
  EditProfileFormDTO,
} from "../../hooks/useProfileViewForm";
import { editProfileFormSchema } from "../validationSchema";

export const useEditProfile = () => {
  const form = useForm<EditProfileFormDTO>({
    resolver: zodResolver(editProfileFormSchema),
    mode: "onChange",
    defaultValues: editProfileDefaultValues,
  });

  const onSubmit = (data: EditProfileFormDTO) => {
    console.log(data);
  };
  return { form, onSubmit };
};
