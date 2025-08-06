import axios from "axios";
import { getCookie, deleteCookie } from "cookies-next/client";

import { ACCESS_TOKEN } from "@/constants/auth";
import { IS_PRODUCTION, STATIC_API_URL } from "@/constants/common";

const restConnector = (cookie?: string) => {
  const CreateRestConnector = axios.create({
    baseURL: STATIC_API_URL,
    timeout: 30000,
    withCredentials: false,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${cookie ?? getCookie(ACCESS_TOKEN)}`,
    },
  });

  CreateRestConnector.interceptors.response.use(
    (response) => response,
    (error) => {
      const status = error.response?.status;
      const message = error.response?.data?.message;

      if (status === 401) {
        deleteCookie(ACCESS_TOKEN);
        window.location.reload();
      }
      if (!IS_PRODUCTION) console.log(error);

      return Promise.resolve({
        data: {
          success: false,
          error: { status, message },
        },
      });
    },
  );

  return CreateRestConnector;
};

export default restConnector;
