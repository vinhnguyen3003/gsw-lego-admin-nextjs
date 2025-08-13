"use client";
import React, { useState } from "react";
import ReactFlagsSelect from "react-flags-select";
import { UseFormReturn } from "react-hook-form";

import BasicFormDetail from "@/components/common/form/basicform/BasicFormDetail";
import { FormInputText } from "@/components/common/form/input/FormInput";
import { Label } from "@/components/ui/Label";

import { IBasicInfo } from "../hooks";

const PersonalInfo = {
  title: "Personal Info",
  data: [
    {
      label: "First Name",
      name: "firstName",
      placeholder: "Nguyen",
    },
    {
      label: "Last Name",
      name: "lastName",
      placeholder: "Van A",
    },
  ],
};

interface IBasicInfoFormEnabled {
  form: UseFormReturn<IBasicInfo>;
}

const BasicInfoFormEnabled = ({ form }: IBasicInfoFormEnabled) => {
  const [currentCountry, setCurrentCountry] = useState<string>("");
  const handleSelectCountry = (value: string) => {
    setCurrentCountry(value);
  };

  return (
    <div className="flex w-full flex-col gap-8">
      <BasicFormDetail
        info={PersonalInfo}
        control={form.control}
        isEdit={true}
      />
      <div className="flex w-full flex-col gap-4">
        <Label>Account Details</Label>
        <div className="flex w-full flex-col gap-4">
          <FormInputText
            control={form.control}
            name="username"
            label="Username"
            labelClassName="text-sm text-neutral-500 m-0"
            inputProps={{
              placeholder: "Dogbiker",
              classNameWrapper: "w-full",
              classNameInput: "w-full",
            }}
          />
          <FormInputText
            control={form.control}
            name="email"
            label="Email"
            labelClassName="text-sm text-neutral-500 m-0"
            inputProps={{
              placeholder: "Dogbiker123@gmail.com",
              classNameWrapper: "w-full",
              classNameInput: "w-full",
            }}
          />
        </div>
      </div>
      <div className="flex w-full flex-col gap-4">
        <Label>Geographic Information</Label>
        <div className="flex w-full flex-col gap-4">
          <FormInputText
            control={form.control}
            name="location"
            label="Location"
            labelClassName="text-sm text-neutral-500 m-0"
            inputProps={{
              placeholder: "175 Ho Van Long",
              classNameWrapper: "w-full",
              classNameInput: "w-full",
            }}
          />
          <div className="space-y-2">
            <Label className="m-0 text-sm text-neutral-500">Country</Label>
            <ReactFlagsSelect
              selected={currentCountry}
              onSelect={handleSelectCountry}
              className="placeholder:text-gray400 h-12 w-full placeholder:text-base"
              selectButtonClassName="!rounded-lg"
              placeholder="Select Country"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BasicInfoFormEnabled;
