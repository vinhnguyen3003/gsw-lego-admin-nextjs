import { Label } from "@radix-ui/react-dropdown-menu";
import React from "react";
import { Control } from "react-hook-form";

import { IBasicInfo } from "@/app/(private)/profile/hooks";

import DateOfBirthInput from "../../date-input-combos/DateOfBirthInput";
import { FormInputText } from "../input/FormInput";

interface BasicFormDetailProps {
  info: {
    title?: string;
    data: Array<any>;
  };
  isEdit?: boolean;
  control: Control<IBasicInfo, any>;
}

const BasicFormDetail = ({ info, isEdit, control }: BasicFormDetailProps) => {
  return (
    <div className="flex w-full flex-col gap-4">
      <Label>{info.title}</Label>
      <div className="flex w-full flex-col gap-4">
        <div className="grid w-full grid-cols-2 gap-4">
          {info.data?.map((item, index) => (
            <FormInputText
              key={index}
              control={control}
              name={item.name}
              label={item.title}
              labelClassName="text-sm text-neutral-500 m-0"
              inputProps={{
                placeholder: item.placeholder,
                disabled: !isEdit,
                classNameWrapper: "w-full",
                classNameInput: "w-full",
              }}
            />
          ))}
        </div>
        <DateOfBirthInput isEditProfile={isEdit} />
      </div>
    </div>
  );
};

export default BasicFormDetail;
