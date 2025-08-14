import { useState } from "react";

import { DatePickerCustom } from "../../form/date-picker/DatePickerCustom";
import { FlexLayout } from "../FlexLayout";

export const DateRangePicker = () => {
  const [fromDate, setFromDate] = useState<Date | undefined>(undefined);

  const [toDate, setToDate] = useState<Date | undefined>(undefined);

  console.log(fromDate);
  console.log(toDate);

  return (
    <FlexLayout gap="gap-6">
      <DatePickerCustom value={fromDate as Date} onChange={setFromDate} />

      <DatePickerCustom value={toDate as Date} onChange={setToDate} />
    </FlexLayout>
  );
};
