import { getDate, getMonth, getYear } from "date-fns";
import { UseFormSetValue } from "react-hook-form";

import { EditProfileFormDTO } from "../hooks/useProfileViewForm";

export const handleSetBirthday = (
  birthdate: string,
  setValue: UseFormSetValue<EditProfileFormDTO>,
) => {
  if (birthdate) {
    const convertBirthdate = new Date(String(birthdate));
    setValue("dateOfBirth.day", String(getDate(convertBirthdate)));
    setValue("dateOfBirth.month", String(getMonth(convertBirthdate) + 1));
    setValue("dateOfBirth.year", String(getYear(convertBirthdate)));
    return;
  }

  setValue("dateOfBirth.day", "");
  setValue("dateOfBirth.month", "");
  setValue("dateOfBirth.year", "");
};
