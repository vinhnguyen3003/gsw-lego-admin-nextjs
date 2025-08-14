import { usePathname, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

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

export const useProfileViewForm = () => {
  const router = useRouter();

  const pathname = usePathname();

  const form = useForm<EditProfileFormDTO>({
    mode: "onChange",
    defaultValues,
  });

  const onSubmit = () => {
    router.push(`${pathname}/edit`);
  };
  return { form, onSubmit };
};
