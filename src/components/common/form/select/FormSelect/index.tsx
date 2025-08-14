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
import { OptionType } from "@/types/select";
import { cn } from "@/utils";

import { SelectCustom, SelectCustomProps } from "../SelectCustom";

export interface PropsFormSelect<T extends FieldValues> {
  name: FieldPath<T>;
  control: Control<T>;
  label?: string;
  labelClassName?: string;
  messageClassName?: string;
  defaultValue?: FieldPathValue<T, FieldPath<T>>;
  options: OptionType[];
  selectProps?: SelectCustomProps;
}

export const FormSelect = <T extends FieldValues>(
  props: PropsFormSelect<T>,
) => {
  const {
    control,
    name,
    label,
    labelClassName,
    messageClassName,
    defaultValue,
    options,
    selectProps,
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
            <SelectCustom
              {...selectProps}
              value={value}
              onValueChange={onChange}
              options={options}
            />
          </FormControl>
          <FormMessage className={cn(messageClassName)} />
        </FormItem>
      )}
    />
  );
};
