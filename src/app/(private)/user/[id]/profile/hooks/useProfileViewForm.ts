import { getDate, getMonth, getYear } from "date-fns";
import { useParams, usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { handleAxiosError } from "@/helpers/axios";
import { getUserDetail } from "@/services/user/userHandlers";
import { UserDetailResponse } from "@/types/user/user.response";
import { USER_STATUS } from "@/types/user/user.type";

export interface EditProfileFormDTO {
  firstName?: string;
  lastName?: string;
  username: string;
  email: string;
  location: string;
  country?: string;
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
  country: "VN",
};

const initialValues: UserDetailResponse = {
  user: {
    id: "",
    firstName: "",
    lastName: "",
    birthdate: "",
    username: "",
    email: "",
    status: USER_STATUS.ACTIVE,
    country: "VN",
  },
};

export const useProfileViewForm = () => {
  const router = useRouter();
  const [userDetailData, setUserDetailData] =
    useState<UserDetailResponse>(initialValues);
  const pathname = usePathname();
  const { id } = useParams();

  const form = useForm<EditProfileFormDTO>({
    mode: "onChange",
    defaultValues: editProfileDefaultValues,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getUserDetail(String(id));

        if (!response.success) {
          toast.error(response.message || "Failed to load users");
          return;
        }
        setUserDetailData(response.data);
        const convertBirthdate = new Date(String(response.data.user.birthdate));

        const userDetailForm: EditProfileFormDTO = {
          firstName: response.data.user.firstName,
          lastName: response.data.user.lastName,
          dateOfBirth: {
            day: String(getDate(convertBirthdate)),
            month: String(getMonth(convertBirthdate) + 1),
            year: String(getYear(convertBirthdate)),
          },
          username: response.data.user.username,
          email: response.data.user.email,
          location: "",
          country: response.data.user.country,
        };

        console.log(userDetailForm);
        form.reset(userDetailForm);
      } catch (error) {
        const errorMessage = handleAxiosError(error);
        toast.error(errorMessage);
      }
    };

    fetchData();
  }, [id, form]);

  const onSubmit = () => {
    router.push(`${pathname}/edit`);
  };
  return { form, onSubmit, userDetailData };
};
