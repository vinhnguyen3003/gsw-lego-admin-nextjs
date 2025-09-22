import { zodResolver } from "@hookform/resolvers/zod";
import { setCookie } from "cookies-next/client";
import { useRouter } from "next/navigation";
import { useContext, useState } from "react";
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

  const [loading, setLoading] = useState(false);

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
      setLoading(true);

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
      router.push("/user");
    } catch (error) {
      toast.error(handleAxiosError(error));
    } finally {
      setLoading(false);
    }
  };
  return { form, onSubmit, loading };
};
