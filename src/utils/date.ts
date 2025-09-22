import { format, subDays } from "date-fns";

import { FORMAT_DASH_YYYY_MM_DD } from "@/constants/date";

export interface DateRange {
  fromDate: string;
  toDate: string;
}

export const getDateRangeFromPeriod = (
  periodDays: number,
  now: Date = new Date(),
): DateRange => {
  const days = Math.max(1, Math.floor(Number(periodDays)) || 1);

  const to = now;
  const from = subDays(to, days - 1);

  return {
    fromDate: format(from, FORMAT_DASH_YYYY_MM_DD),
    toDate: format(to, FORMAT_DASH_YYYY_MM_DD),
  };
};
