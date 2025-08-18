"use client";
import { format, parse } from "date-fns";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import { FORM_DD_MM_YYYY } from "@/constants/date";

import { DatePickerCustom } from "../../form/date-picker/DatePickerCustom";
import { FlexLayout } from "../FlexLayout";

const convertDateParams = (dateParams: string | null) => {
  if (!dateParams) return undefined;

  return parse(dateParams, FORM_DD_MM_YYYY, new Date());
};

export const DateRangePicker = () => {
  const router = useRouter();
  const pathname = usePathname();

  const searchParams = useSearchParams();
  const fromDateParams = searchParams.get("fromDate");
  const toDateParams = searchParams.get("toDate");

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
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }

      router.push(pathname + "?" + params.toString(), { scroll: false });
    },
    [router, pathname, searchParams],
  );

  const handleOnChangeFromDate = (date: Date | undefined) => {
    setFromDate(date);
    updateQuery("fromDate", date ? format(date, FORM_DD_MM_YYYY) : "");
  };

  const handleOnChangeToDate = (date: Date | undefined) => {
    setToDate(date);
    updateQuery("toDate", date ? format(date, FORM_DD_MM_YYYY) : "");
  };

  return (
    <FlexLayout gap="gap-6">
      <DatePickerCustom value={fromDate} onChange={handleOnChangeFromDate} />

      <DatePickerCustom
        value={toDate}
        onChange={handleOnChangeToDate}
        placeholder="To Date"
      />
    </FlexLayout>
  );
};
