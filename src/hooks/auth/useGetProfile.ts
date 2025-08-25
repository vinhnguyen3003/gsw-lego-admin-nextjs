import { getCookie } from "cookies-next/client";
import { useContext, useEffect } from "react";

import { ACCESS_TOKEN } from "@/constants/auth";
import { AppContext } from "@/contexts/app/app.context";
import { getProfile } from "@/services/auth/authHandlers";

export const useGetProfile = () => {
  const { state, dispatch } = useContext(AppContext);

  const { isAuthenticated } = state;

  const access_token = getCookie(ACCESS_TOKEN);

  useEffect(() => {
    if (!access_token) return;

    if (isAuthenticated) return;

    const fetchProfile = async () => {
      try {
        const response = await getProfile();

        if (!response.success) {
          console.log(response.message);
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
      }
    };

    fetchProfile();
  }, [access_token, isAuthenticated, dispatch]);

  return {};
};
