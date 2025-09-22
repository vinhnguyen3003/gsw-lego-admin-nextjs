import { getCookie } from "cookies-next/client";
import { useContext, useEffect, useState } from "react";

import { ACCESS_TOKEN } from "@/constants/auth";
import { AppContext } from "@/contexts/app/app.context";
import { getProfile } from "@/services/auth/authHandlers";

export const useGetProfile = () => {
  const { state, dispatch } = useContext(AppContext);

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const { isAuthenticated } = state;

  const access_token = getCookie(ACCESS_TOKEN);

  useEffect(() => {
    if (!access_token) return;

    if (isAuthenticated) return;

    const fetchProfile = async () => {
      try {
        setIsLoading(true);
        const response = await getProfile();

        if (!response.success) {
          return;
        }

        dispatch({
          type: "SET_AUTHENTICATED",
          payload: {
            isAuthenticated: true,
            systemUser: response.data,
          },
        });
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, [access_token, isAuthenticated, dispatch]);

  return { isLoading };
};
