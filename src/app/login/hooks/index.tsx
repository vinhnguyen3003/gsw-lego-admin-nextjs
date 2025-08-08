import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { userFormSchema } from "../validationSchema";

interface LoginFormType {
  username: string;
  password: string;
}

export const useLogin = () => {
  const form = useForm<LoginFormType>({
    resolver: zodResolver(userFormSchema),
    mode: "onChange",
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = (data: LoginFormType) => {
    console.log(data);
  };
  return { form, onSubmit };
};
