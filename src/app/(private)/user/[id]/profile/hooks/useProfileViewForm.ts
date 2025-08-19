import { usePathname, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

export interface EditProfileFormDTO {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  location: string;
  // country: string;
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
  location: "",
  // country: "",
};

export const useProfileViewForm = () => {
  const router = useRouter();

  const pathname = usePathname();

  const form = useForm<EditProfileFormDTO>({
    mode: "onChange",
    defaultValues: editProfileDefaultValues,
  });

  const onSubmit = () => {
    router.push(`${pathname}/edit`);
  };
  return { form, onSubmit };
};
