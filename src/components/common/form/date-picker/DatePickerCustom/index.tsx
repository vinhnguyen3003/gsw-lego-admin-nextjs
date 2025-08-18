"use client";

import { PopoverProps } from "@radix-ui/react-popover";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { ComponentProps, FC, useState } from "react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { FORM_DD_MM_YYYY } from "@/constants/date";
import { cn } from "@/utils";

export interface CalendarSelectProps extends ComponentProps<FC<PopoverProps>> {
  placeholder?: string;
  classNameButton?: string;
  value: Date;
  // eslint-disable-next-line no-unused-vars
  onChange: (date: Date | undefined) => void;
}

export function DatePickerCustom(props: CalendarSelectProps) {
  const {
    placeholder = "From Date",
    classNameButton = cn(
      "h-12 w-full max-w-[200px]",
      "solid border-[1px] border-neutral-100",
      "bg-white hover:bg-white",
    ),
    value,
    onChange,
    ...rest
  } = props;

  const [open, setOpen] = useState(false);
  const [date, setDate] = useState<Date | undefined>(value);

  const handleSelect = (selected: Date | undefined) => {
    setDate(selected);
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
            {date ? format(date, FORM_DD_MM_YYYY) : placeholder}
          </p>
          <CalendarIcon className="h-5 w-5" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto overflow-hidden p-0" align="start">
        <Calendar
          mode="single"
          selected={date}
          captionLayout="dropdown"
          onSelect={handleSelect}
        />
      </PopoverContent>
    </Popover>
  );
}
