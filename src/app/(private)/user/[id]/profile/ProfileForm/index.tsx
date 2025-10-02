"use client";

import { ReactNode } from "react";
import { UseFormReturn } from "react-hook-form";

import { FormInputText } from "@/components/common/form/input/FormInput";
import { FormDateOfBirthCustom } from "@/components/common/form/input/FormInput/FormDateOfBirth";
import { FormSelect } from "@/components/common/form/select/FormSelect";
import { FormSelectCountry } from "@/components/common/form/select/FormSelect/FormSelectCountry";
import { FormTextarea } from "@/components/common/form/textarea/FormTextarea";
import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { FormFieldGroup } from "@/components/common/ui/FormFieldGroup";
import { FormGroup } from "@/components/common/ui/FormGroup";
import { cn } from "@/utils";

import { labelOptions } from "../constant";
import { EditProfileFormDTO } from "../hooks/useProfileViewForm";

interface Props {
  form: UseFormReturn<EditProfileFormDTO>;
  disabled?: boolean;
  renderButtonForm: ReactNode;
}

export const ProfileForm = (props: Props) => {
  const { form, disabled = false, renderButtonForm } = props;

  const {
    control,
    formState: { errors },
  } = form;

  return (
    <FormGroup
      title="Basic Info"
      renderFormFieldGroup={
        <FlexLayout gap="gap-6" direction="column">
          <FormFieldGroup
            title="Personal Info"
            renderFields={
              <FlexLayout direction="column" gap="gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormInputText
                    control={control}
                    name="firstName"
                    label="First Name"
                    inputProps={{
                      placeholder: "Type here....",
                      disabled,
                      classNameWrapper: cn(
                        errors["lastName"]?.message ? "mb-7" : "",
                      ),
                    }}
                  />
                  <FormInputText
                    control={control}
                    name="lastName"
                    label="Last Name"
                    inputProps={{
                      placeholder: "Type here....",
                      disabled,
                      classNameWrapper: cn(
                        errors["firstName"]?.message ? "mb-7" : "",
                      ),
                    }}
                  />
                </div>

                <FormDateOfBirthCustom
                  control={control}
                  name="dateOfBirth"
                  labelBirthday="Birthday"
                  labelMonth="Month"
                  labelYear="Year"
                  disabled={disabled}
                />
              </FlexLayout>
            }
          />
          <FormFieldGroup
            title="Account details"
            renderFields={
              <FlexLayout direction="column" gap="gap-4">
                <FormInputText
                  control={control}
                  name="username"
                  label="Username"
                  inputProps={{
                    placeholder: "Type here....",
                    disabled: true,
                  }}
                />
                <FormInputText
                  control={control}
                  name="email"
                  label="Email"
                  inputProps={{
                    placeholder: "Type here....",
                    disabled: true,
                  }}
                />

                <FormSelect
                  control={control}
                  name="label"
                  label="Label"
                  options={labelOptions}
                  selectProps={{
                    options: labelOptions,
                    disabled,
                  }}
                />
              </FlexLayout>
            }
          />
          <FormFieldGroup
            title="Geographic Information"
            renderFields={
              <FlexLayout direction="column" gap="gap-4">
                <FormTextarea
                  name="location"
                  control={control}
                  label="Address"
                  textareaProps={{
                    placeholder: "Type here....",
                    disabled,
                  }}
                />

                <FormInputText
                  control={control}
                  name="city"
                  label="City"
                  inputProps={{
                    placeholder: "Type here....",
                    disabled,
                  }}
                />

                <FormSelectCountry
                  control={control}
                  name="country"
                  label="Country"
                  disabled={disabled}
                />
              </FlexLayout>
            }
          />
        </FlexLayout>
      }
      renderButtonForm={renderButtonForm}
    />
  );
};
