import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useContext } from "react";
import { useForm } from "react-hook-form";

import { AppContext } from "@/contexts/app/app.context";

import { userFormSchema } from "../validationSchema";

interface LoginFormType {
  username: string;
  password: string;
}

export const useLogin = () => {
  const router = useRouter();

  const { state, dispatch } = useContext(AppContext);

  const form = useForm<LoginFormType>({
    resolver: zodResolver(userFormSchema),
    mode: "onChange",
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = (data: LoginFormType) => {
    router.push("/user");

    dispatch({
      type: "SET_AUTHENTICATED",
      payload: {
        ...state,
        isAuthenticated: true,
        username: data.username,
      },
    });
  };
  return { form, onSubmit };
};
