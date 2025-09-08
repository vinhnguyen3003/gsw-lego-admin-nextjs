"use client";

import { CalendarDays } from "lucide-react";
import { useState } from "react";

import { ButtonCustom } from "@/components/common/form/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/Popover";
import { cn } from "@/utils";

const periods = [
  { value: "7", label: "Last 7 days" },
  { value: "30", label: "Last 30 days" },
  { value: "90", label: "Last 90 days" },
];

const ReportPeriodPicker = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<(typeof periods)[0]>(
    periods[0],
  );
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <ButtonCustom
          variant="secondary"
          height="h-full"
          className={cn(
            "w-full bg-neutral-50 hover:cursor-pointer hover:bg-neutral-100",
            !selectedPeriod && "text-muted-foreground",
          )}
        >
          <CalendarDays className="mr-2 h-4 w-4" />
          {selectedPeriod.label}
        </ButtonCustom>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-1">
        <div className="flex flex-col">
          {periods.map((period) => (
            <div
              key={period.value}
              className="hover:bg-accent cursor-pointer rounded-md p-2"
              onClick={() => {
                setSelectedPeriod(period);
                setIsOpen(false);
              }}
            >
              {period.label}
            </div>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default ReportPeriodPicker;
