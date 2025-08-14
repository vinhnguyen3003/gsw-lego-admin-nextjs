import { Square, SquareCheck } from "lucide-react";
import React, { useState } from "react";
import { UseFormReturn } from "react-hook-form";

import { ButtonCustom } from "@/components/common/form/button";
import { FormInputText } from "@/components/common/form/input/FormInput";

import { IBanAccountProps } from "../hooks/useBanAccount";

interface IBanAccountPageViewProps {
  form: UseFormReturn<IBanAccountProps>;
}

const BanAccountPageView = (props: IBanAccountPageViewProps) => {
  const { form } = props;
  const { control } = form;
  const [isChecked, setIsChecked] = useState(false);

  const handleSetIsChecked = () => {
    setIsChecked(!isChecked);
  };

  return (
    <div className="bg-neutral-white flex flex-col gap-10 p-5">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold">Ban Account</h2>
        <p className="font-[400] text-neutral-700">
          Please confirm that you want to lock the account. The user will not be
          able to access the system until you unlock it.
        </p>
      </div>
      <div className="space-y-6">
        <FormInputText
          name="username"
          label="Username"
          control={control}
          inputProps={{ placeholder: "Type here...." }}
          labelClassName="mb-0 text-neutral-500 font-semibold"
        />
        <FormInputText
          name="email"
          label="Email"
          control={control}
          inputProps={{ placeholder: "Type here...." }}
          labelClassName="mb-0 font-semibold text-neutral-500"
        />
      </div>
      <div className="flex items-center gap-4">
        <button onClick={handleSetIsChecked}>
          {isChecked ? <SquareCheck /> : <Square />}
        </button>
        <p>I want to ban this account.</p>
      </div>
      <ButtonCustom
        className={!isChecked ? "bg-neutral-100 text-neutral-500" : ""}
        disabled={!isChecked}
      >
        Ban account
      </ButtonCustom>
    </div>
  );
};

export default BanAccountPageView;
