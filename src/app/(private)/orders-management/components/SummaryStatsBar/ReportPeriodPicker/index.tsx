"use client";

import { CalendarDays } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";

import { ButtonCustom } from "@/components/common/form/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/Popover";
import { urlQueryParams } from "@/helpers/urlSearchParams";
import { cn } from "@/utils";
import { getDateRangeFromPeriod } from "@/utils/date";

const periods = [
  { value: 0, label: "No time filter" },
  { value: 1, label: "Last 24 hours" },
  { value: 7, label: "Last 7 days" },
  { value: 30, label: "Last 30 days" },
  { value: 90, label: "Last 90 days" },
];

const ReportPeriodPicker = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<(typeof periods)[0]>(
    periods[0],
  );
  const [isOpen, setIsOpen] = useState(false);

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const updateQuery = useCallback(
    (key: string, value: string) => {
      router.push(urlQueryParams(searchParams, pathname, key, value));
    },
    [router, searchParams, pathname],
  );

  const applyPeriodToQuery = (days: number) => {
    const { fromDate } = getDateRangeFromPeriod(days);
    console.log(fromDate);
    updateQuery("fromDateStats", fromDate);
  };

  const handleSelectPeriod = (period: (typeof periods)[number]) => {
    setSelectedPeriod(period);
    if (period.value !== 0) {
      applyPeriodToQuery(period.value);
    } else {
      updateQuery("fromDateStats", "");
    }
    setIsOpen(false);
  };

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
              onClick={() => handleSelectPeriod(period)}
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
