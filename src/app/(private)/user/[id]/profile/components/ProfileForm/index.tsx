import { ReactNode } from "react";
import { UseFormReturn } from "react-hook-form";

import { FormInputText } from "@/components/common/form/input/FormInput";
import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { FormFieldGroup } from "@/components/common/ui/FormFieldGroup";
import { FormGroup } from "@/components/common/ui/FormGroup";

import { EditProfileFormDTO } from "../../hooks/useProfileViewForm";

interface Props {
  form: UseFormReturn<EditProfileFormDTO>;
  disabled?: boolean;
  renderButtonForm: ReactNode;
}

export const ProfileForm = (props: Props) => {
  const { form, disabled = false, renderButtonForm } = props;

  const { control } = form;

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
                    }}
                  />
                  <FormInputText
                    control={control}
                    name="lastName"
                    label="Last Name"
                    inputProps={{
                      placeholder: "Type here....",
                      disabled,
                    }}
                  />
                </div>

                {/* <div className="grid grid-cols-3 gap-4">
                  <FormInputText
                    control={control}
                    name=""
                    label="Birthday"
                    inputProps={{
                      placeholder: "Type here....",
                    }}
                  />
                  <FormInputText
                    control={control}
                    name="username"
                    label="Username"
                    inputProps={{
                      placeholder: "Type here....",
                    }}
                  />
                  <FormInputText
                    control={control}
                    name="username"
                    label="Username"
                    inputProps={{
                      placeholder: "Type here....",
                    }}
                  />
                </div> */}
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
              </FlexLayout>
            }
          />
          <FormFieldGroup
            title="Geographic Information"
            renderFields={
              <FlexLayout direction="column" gap="gap-4">
                <FormInputText
                  control={control}
                  name="location"
                  label="Location"
                  inputProps={{
                    placeholder: "Type here....",
                    disabled,
                  }}
                />

                {/* <div className="space-y-2">
                  <Label className="m-0 text-sm text-neutral-500">
                    Country
                  </Label>
                  <ReactFlagsSelect
                    selected={currentCountry}
                    onSelect={handleSelectCountry}
                    className="placeholder:text-gray400 h-12 w-full placeholder:text-base"
                    selectButtonClassName="!rounded-lg"
                    placeholder="Select Country"
                  />
                </div> */}
              </FlexLayout>
            }
          />
        </FlexLayout>
      }
      renderButtonForm={renderButtonForm}
    />
  );
};
