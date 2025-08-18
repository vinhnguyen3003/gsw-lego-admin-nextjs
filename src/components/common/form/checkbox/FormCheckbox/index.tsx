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

import {
  CheckboxWithText,
  CheckboxWithTextProps,
} from "../CheckboxCustom/CheckboxWithText";

export interface FormCheckBoxProps<T extends FieldValues> {
  name: FieldPath<T>;
  control: Control<T>;
  label?: string;
  labelClassName?: string;
  messageClassName?: string;
  defaultValue?: FieldPathValue<T, FieldPath<T>>;
  checkboxWithTextProps?: CheckboxWithTextProps;
  checkboxLabel: string;
}

export const FormCheckbox = <T extends FieldValues>(
  props: FormCheckBoxProps<T>,
) => {
  const {
    control,
    name,
    label,
    labelClassName,
    messageClassName,
    defaultValue,
    checkboxLabel,
    checkboxWithTextProps,
  } = props;
  return (
    <FormField
      control={control}
      name={name}
      defaultValue={defaultValue}
      render={({ field: { value, onChange, disabled, onBlur } }) => (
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
            <CheckboxWithText
              id={name}
              name={name}
              label={checkboxLabel}
              checkBoxProps={{
                checked: value,
                onCheckedChange: onChange,
                disabled,
                onBlur,
              }}
              {...checkboxWithTextProps}
            />
          </FormControl>
          <FormMessage className={cn(messageClassName)} />
        </FormItem>
      )}
    />
  );
};
