import { ComponentProps, ReactNode } from "react";
import {
  Control,
  ControllerRenderProps,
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

import { TextareaCustom } from "../TextareaCustom";

export interface PropsFormTextarea<T extends FieldValues> {
  name: FieldPath<T>;
  control: Control<T>;
  label?: string;
  labelClassName?: string;
  messageClassName?: string;
  defaultValue?: FieldPathValue<T, FieldPath<T>>;
  children?:
    | ReactNode
    // eslint-disable-next-line no-unused-vars
    | ((field: ControllerRenderProps<T, FieldPath<T>>) => ReactNode);
}

export interface TextareaFormProps<T extends FieldValues>
  extends PropsFormTextarea<T> {
  textareaProps?: ComponentProps<typeof TextareaCustom>;
}

export const FormTextarea = <T extends FieldValues>(
  props: TextareaFormProps<T>,
) => {
  const {
    control,
    name,
    label,
    labelClassName,
    messageClassName,
    defaultValue,
    children,
    textareaProps,
  } = props;

  return (
    <FormField
      control={control}
      name={name}
      defaultValue={defaultValue}
      render={({ field }) => (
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
            {typeof children === "function"
              ? children(field)
              : (children ?? <TextareaCustom {...field} {...textareaProps} />)}
          </FormControl>
          <FormMessage className={messageClassName} />
        </FormItem>
      )}
    />
  );
};
