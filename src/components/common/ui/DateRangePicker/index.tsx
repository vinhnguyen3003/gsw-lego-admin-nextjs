"use client";
import { format, parse } from "date-fns";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import { FORMAT_DASH_YYYY_MM_DD } from "@/constants/date";
import { QUERY_PARAMS } from "@/constants/query";
import { urlQueryParams } from "@/helpers/urlSearchParams";
import { cn } from "@/utils";

import { DatePickerCustom } from "../../form/date-picker/DatePickerCustom";
import { FlexLayout } from "../FlexLayout";

interface DateRangePickerProps {
  width?: string;
  height?: string;
  gap?: string;
  className?: string;
}

const convertDateParams = (dateParams: string | null) => {
  if (!dateParams) return undefined;

  return parse(dateParams, FORMAT_DASH_YYYY_MM_DD, new Date());
};

export const DateRangePicker = (props: DateRangePickerProps) => {
  const { width = "w-[424px]", height, gap = "gap-6", className } = props;

  const router = useRouter();
  const pathname = usePathname();

  const searchParams = useSearchParams();
  const fromDateParams = searchParams.get(QUERY_PARAMS.FROM_DATE);
  const toDateParams = searchParams.get(QUERY_PARAMS.TO_DATE);

  const convertFromDateParams: Date | undefined =
    convertDateParams(fromDateParams);

  const convertToDateParams: Date | undefined = convertDateParams(toDateParams);

  const [fromDate, setFromDate] = useState<Date | undefined>(
    convertFromDateParams,
  );

  const [toDate, setToDate] = useState<Date | undefined>(convertToDateParams);

  useEffect(() => {
    if (!fromDateParams) {
      setFromDate(undefined);
    }

    if (!toDateParams) {
      setToDate(undefined);
    }
  }, [toDateParams, fromDateParams]);

  const updateQuery = useCallback(
    (key: string, value: string) => {
      router.push(urlQueryParams(searchParams, pathname, key, value));
    },
    [router, searchParams, pathname],
  );

  const handleOnChangeFromDate = (date: Date | undefined) => {
    setFromDate(date);
    updateQuery("fromDate", date ? format(date, FORMAT_DASH_YYYY_MM_DD) : "");
  };

  const handleOnChangeToDate = (date: Date | undefined) => {
    setToDate(date);
    updateQuery("toDate", date ? format(date, FORMAT_DASH_YYYY_MM_DD) : "");
  };

  return (
    <FlexLayout gap={gap} className={cn(width, height, className)}>
      <DatePickerCustom value={fromDate} onChange={handleOnChangeFromDate} />

      <DatePickerCustom
        value={toDate}
        onChange={handleOnChangeToDate}
        placeholder="To Date"
      />
    </FlexLayout>
  );
};
