import { Square, SquareCheck } from "lucide-react";
import React, { useState } from "react";
import { UseFormReturn } from "react-hook-form";

import { ButtonCustom } from "@/components/common/form/button";
import { CheckboxCustom } from "@/components/common/form/checkbox/CheckboxCustom";
import { CheckboxWithText } from "@/components/common/form/checkbox/CheckboxCustom/CheckboxWithText";
import { FormInputText } from "@/components/common/form/input/FormInput";
import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { FormFieldGroup } from "@/components/common/ui/FormFieldGroup";
import { FormGroup } from "@/components/common/ui/FormGroup";

import { IBanAccountProps } from "../hooks/useBanAccount";

interface IBanAccountPageViewProps {
  form: UseFormReturn<IBanAccountProps>;
}

const BanAccountPageView = (props: IBanAccountPageViewProps) => {
  const { form } = props;
  const { control } = form;
  const [isChecked, setIsChecked] = useState<boolean>(false);

  const handleSetIsChecked = () => {
    setIsChecked(!isChecked);
  };

  const renderButtonForm = (
    <ButtonCustom disabled={!isChecked}>Ban account</ButtonCustom>
  );

  return (
    <FormGroup
      title="Ban Account"
      description="Please confirm that you want to lock the account. The user will not be able to access the system until you unlock it."
      renderFormFieldGroup={
        <FlexLayout direction="column" gap="gap-6">
          <FormFieldGroup
            title="Account Details"
            renderFields={
              <FlexLayout direction="column" gap="gap-4">
                <FormInputText
                  name="username"
                  label="Username"
                  control={control}
                  inputProps={{ placeholder: "Type here....", disabled: false }}
                />
                <FormInputText
                  name="email"
                  label="Email"
                  control={control}
                  inputProps={{ placeholder: "Type here....", disabled: false }}
                />
              </FlexLayout>
            }
          />

          <CheckboxCustom />

          <CheckboxWithText
            id="kakak"
            name="ok-kakak"
            label="I want to ban this account"
            description="kakakakkak hehehehh e"
          />

          <div className="flex items-center gap-4">
            <button onClick={handleSetIsChecked}>
              {isChecked ? <SquareCheck /> : <Square />}
            </button>
            <p>I want to ban this account.</p>
          </div>
        </FlexLayout>
      }
      renderButtonForm={renderButtonForm}
    />
  );
};

export default BanAccountPageView;
