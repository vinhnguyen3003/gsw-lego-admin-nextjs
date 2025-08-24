import { zodResolver } from "@hookform/resolvers/zod";
import { setCookie } from "cookies-next/client";
import { useRouter } from "next/navigation";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { ACCESS_TOKEN } from "@/constants/auth";
import { AppContext } from "@/contexts/app/app.context";
import { handleAxiosError } from "@/helpers/axios";
import { signInWithCredentialHandlers } from "@/services/auth/authHandlers";
import { ApiResponse } from "@/types/api";
import { LoginFormPayload } from "@/types/auth/auth.payload";
import { AuthResponse } from "@/types/auth/auth.response";

import { userFormSchema } from "../validationSchema";

export const useLogin = () => {
  const router = useRouter();

  const { state, dispatch } = useContext(AppContext);

  const form = useForm<LoginFormPayload>({
    resolver: zodResolver(userFormSchema),
    mode: "onChange",
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormPayload) => {
    try {
      const response: ApiResponse<AuthResponse> =
        await signInWithCredentialHandlers(data);

      if (!response.success) {
        toast.error(response.message);
        return;
      }

      setCookie(ACCESS_TOKEN, response.data.access_token);

      dispatch({
        type: "SET_AUTHENTICATED",
        payload: {
          ...state,
          isAuthenticated: true,
          systemUser: response.data.systemUser,
        },
      });

      toast.success("Login success!");
      router.push("/dashboard");
    } catch (error) {
      toast.error(handleAxiosError(error));
    }
  };
  return { form, onSubmit };
};
