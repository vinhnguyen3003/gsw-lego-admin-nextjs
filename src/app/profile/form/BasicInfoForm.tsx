"use client";
import React, { useState } from "react";
import ReactFlagsSelect from "react-flags-select";

import BasicFormDetail from "@/components/common/form/basicform/BasicFormDetail";
import { ButtonCustom } from "@/components/common/form/button";
import { FormInputText } from "@/components/common/form/input/FormInput";
import { Form } from "@/components/ui/Form";
import { Label } from "@/components/ui/Label";

import { useBasicInfo } from "../hooks";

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

const BasicInfoForm = () => {
  const { form, onSubmit, control, handleSubmit } = useBasicInfo();
  const [currentCountry, setCurrentCountry] = useState<string>("");
  const handleSelectCountry = (value: string) => {
    setCurrentCountry(value);
  };

  return (
    <Form {...form}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex w-full flex-col gap-8"
      >
        <BasicFormDetail
          info={PersonalInfo}
          // isEdit={isEdit}
          control={control}
        />
        <div className="flex w-full flex-col gap-4">
          <Label>Account Details</Label>
          <div className="flex w-full flex-col gap-4">
            <FormInputText
              control={control}
              name="username"
              label="Username"
              labelClassName="text-sm text-neutral-500 m-0"
              inputProps={{
                placeholder: "Dogbiker",
                // disabled: !isEdit,
                classNameWrapper: "w-full",
                classNameInput: "w-full",
              }}
            />
            <FormInputText
              control={control}
              name="email"
              label="Email"
              labelClassName="text-sm text-neutral-500 m-0"
              inputProps={{
                placeholder: "Dogbiker123@gmail.com",
                // disabled: !isEdit,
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
              control={control}
              name="location"
              label="Location"
              labelClassName="text-sm text-neutral-500 m-0"
              inputProps={{
                placeholder: "175 Ho Van Long",
                // disabled: !isEdit,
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
                // disabled={!isEdit}
              />
            </div>
          </div>
        </div>
        {/* {isEdit ? (
          <div className="flex w-1/2 gap-4">
            <ButtonCustom
              onClick={handleSetIsEdit}
              className="bg-neutral-300 text-white hover:bg-neutral-200"
            >
              Cancel
            </ButtonCustom>
            <ButtonCustom onClick={handleSetIsEdit}>Save</ButtonCustom>
          </div>
        ) : (
          <ButtonCustom onClick={handleSetIsEdit}>Edit</ButtonCustom>
        )} */}
      </form>
    </Form>
  );
};

export default BasicInfoForm;
