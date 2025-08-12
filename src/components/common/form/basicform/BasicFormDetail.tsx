import { Label } from "@radix-ui/react-dropdown-menu";
import React from "react";
import { Control } from "react-hook-form";

import { IBasicInfo } from "@/app/profile/hooks";

import DateOfBirthInput from "../../date-input-combos/DateOfBirthInput";
import { FormInputText } from "../input/FormInput";

interface BasicFormDetailProps {
  isEdit: boolean;
  control: Control<IBasicInfo, any>;
}

const BasicFormDetail = ({ isEdit, control }: BasicFormDetailProps) => {
  return (
    <div className="flex w-full flex-col gap-4">
      <Label>Personal Info</Label>
      <div className="flex w-full flex-col gap-4">
        <div className="grid w-full grid-cols-2 gap-4">
          <FormInputText
            control={control}
            name="firstName"
            label="First Name"
            labelClassName="text-sm text-neutral-500 m-0"
            inputProps={{
              placeholder: "Nguyen",
              disabled: !isEdit,
              classNameWrapper: "w-full",
              classNameInput: "w-full",
            }}
          />
          <FormInputText
            control={control}
            name="lastName"
            label="Last Name"
            labelClassName="text-sm text-neutral-500 m-0"
            inputProps={{
              placeholder: "Van A",
              disabled: !isEdit,
              classNameWrapper: "w-full",
              classNameInput: "w-full",
            }}
          />
        </div>
        <DateOfBirthInput isEditProfile={isEdit} />
      </div>
    </div>
  );
};

export default BasicFormDetail;
