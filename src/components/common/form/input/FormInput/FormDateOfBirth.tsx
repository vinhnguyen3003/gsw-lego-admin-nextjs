import { Control, Controller } from "react-hook-form";

import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { FormFieldGroup } from "@/components/common/ui/FormFieldGroup";
import { FormControl } from "@/components/ui/Form";
import { cn } from "@/utils";

import { InputText } from "../InputCustom/InputText";
import { FormInput } from ".";

interface FormDateOfBirthProps {
  name: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any>;
  labelGroup?: string;
  labelBirthday?: string;
  labelMonth?: string;
  labelYear?: string;
  disabled?: boolean;
}

export const FormDateOfBirthCustom = (props: FormDateOfBirthProps) => {
  const {
    control,
    name,
    labelBirthday = "",
    labelGroup,
    labelMonth = "",
    labelYear = "",
    disabled,
  } = props;

  return (
    <FormInput control={control} name={name} label={labelGroup}>
      {() => (
        <FlexLayout gap="gap-4" className="w-full">
          <div className="grid w-full grid-cols-3 gap-4">
            <FormFieldGroup
              title={labelBirthday}
              classNameTitle="mb-1 text-sm font-medium text-black"
              classNameWrapper="w-full"
              gap="gap-2"
              renderFields={
                <Controller
                  name={`${name}.day`}
                  control={control}
                  render={({ field }) => (
                    <FormControl>
                      <InputText
                        placeholder="DD"
                        className={cn("w-full")}
                        disabled={disabled}
                        {...field}
                      />
                    </FormControl>
                  )}
                />
              }
            />

            <FormFieldGroup
              title={labelMonth}
              classNameTitle="mb-1 text-sm font-medium text-black"
              classNameWrapper="w-full"
              gap="gap-2"
              renderFields={
                <Controller
                  name={`${name}.month`}
                  control={control}
                  render={({ field }) => (
                    <FormControl>
                      <InputText
                        placeholder="MM"
                        className={cn("w-full")}
                        disabled={disabled}
                        {...field}
                      />
                    </FormControl>
                  )}
                />
              }
            />

            <FormFieldGroup
              title={labelYear}
              classNameTitle="mb-1 text-sm font-medium text-black"
              classNameWrapper="w-full"
              gap="gap-2"
              renderFields={
                <Controller
                  name={`${name}.year`}
                  control={control}
                  render={({ field }) => (
                    <FormControl>
                      <InputText
                        placeholder="YYYY"
                        className={cn("w-full")}
                        disabled={disabled}
                        {...field}
                      />
                    </FormControl>
                  )}
                />
              }
            />
          </div>
        </FlexLayout>
      )}
    </FormInput>
  );
};
