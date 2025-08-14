"use client";

import { Control, FieldPath, FieldValues } from "react-hook-form";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/Form";
import { cn } from "@/utils";

import { CalendarSelectProps, DatePickerCustom } from "../DatePickerCustom";

interface FormCalendarProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  labelClassName?: string;
  label?: string;
  placeholder?: string;
  calendarSelectProps?: CalendarSelectProps;
}

export function FormDatePicker<T extends FieldValues>({
  control,
  name,
  label,
  labelClassName = "Date of birth",
  calendarSelectProps,
}: FormCalendarProps<T>) {
  return (
    <FormField
      control={control}
      name={name}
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
            <DatePickerCustom {...field} {...calendarSelectProps} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
