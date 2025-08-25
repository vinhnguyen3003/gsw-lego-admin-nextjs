import { deleteCookie } from "cookies-next/client";
import { useRouter } from "next/navigation";
import { useContext } from "react";
import { toast } from "sonner";

import { ACCESS_TOKEN } from "@/constants/auth";
import {
  AppContext,
  initialSystemUserValues,
} from "@/contexts/app/app.context";

export const useLogout = () => {
  const router = useRouter();
  const { dispatch, state } = useContext(AppContext);

  const handleLogout = () => {
    deleteCookie(ACCESS_TOKEN);
    dispatch({
      type: "SET_AUTHENTICATED",
      payload: {
        ...state,
        isAuthenticated: false,
        systemUser: initialSystemUserValues,
      },
    });

    toast.success("Logout successful!");
    router.push("/login");
  };
  return { handleLogout };
};
