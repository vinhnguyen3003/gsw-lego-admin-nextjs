import {
  Control,
  FieldPath,
  FieldPathValue,
  FieldValues,
} from "react-hook-form";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/Form";
import { cn } from "@/utils";

import { SelectCountryCustom } from "../SelectCustom/SelectCountry";

export interface PropsFormSelectCountry<T extends FieldValues> {
  name: FieldPath<T>;
  control: Control<T>;
  label?: string;
  labelClassName?: string;
  messageClassName?: string;
  disabled?: boolean;
  defaultValue?: FieldPathValue<T, FieldPath<T>>;
}

export const FormSelectCountry = <T extends FieldValues>(
  props: PropsFormSelectCountry<T>,
) => {
  const {
    control,
    name,
    label,
    labelClassName,
    messageClassName,
    disabled,
    defaultValue,
  } = props;
  return (
    <FormField
      control={control}
      name={name}
      defaultValue={defaultValue}
      render={({ field: { onChange, value } }) => (
        <FormItem>
          {label && (
            <FormLabel
              className={cn(
                "mb-1 text-sm font-medium text-black",
                labelClassName,
              )}
            >
              {label}
            </FormLabel>
          )}
          <FormControl>
            <SelectCountryCustom
              selected={defaultValue || value}
              onSelect={onChange}
              disabled={disabled}
            />
          </FormControl>
          <FormMessage className={cn(messageClassName)} />
        </FormItem>
      )}
    />
  );
};
