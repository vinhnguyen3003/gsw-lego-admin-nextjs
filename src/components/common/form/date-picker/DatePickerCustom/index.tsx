"use client";

import { PopoverProps } from "@radix-ui/react-popover";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { ComponentProps, FC, useState } from "react";

import { Button } from "@/components/ui/Button";
import { Calendar } from "@/components/ui/Calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/Popover";
import { FORMAT_DASH_DD_MM_YYYY } from "@/constants/date";
import { cn } from "@/utils";

export interface CalendarSelectProps extends ComponentProps<FC<PopoverProps>> {
  placeholder?: string;
  classNameButton?: string;
  value: Date | undefined;
  // eslint-disable-next-line no-unused-vars
  onChange: (date: Date | undefined) => void;
}

export function DatePickerCustom(props: CalendarSelectProps) {
  const {
    placeholder = "From Date",
    classNameButton = cn(
      "h-12 w-[200px] min-w-[140px] max-w-[200px]",
      "solid border-[1px] border-neutral-100",
      "bg-white hover:bg-white",
    ),
    value,
    onChange,
    ...rest
  } = props;

  const [open, setOpen] = useState(false);

  const handleSelect = (selected: Date | undefined) => {
    onChange(selected);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen} {...rest}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          id="calendar-select"
          className={cn(
            classNameButton,
            "flex cursor-pointer items-center justify-between",
          )}
        >
          <p className="text-base font-normal">
            {value ? format(value, FORMAT_DASH_DD_MM_YYYY) : placeholder}
          </p>
          <CalendarIcon className="h-5 w-5" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto overflow-hidden p-0" align="start">
        <Calendar
          mode="single"
          selected={value}
          captionLayout="dropdown"
          onSelect={handleSelect}
        />
      </PopoverContent>
    </Popover>
  );
}
