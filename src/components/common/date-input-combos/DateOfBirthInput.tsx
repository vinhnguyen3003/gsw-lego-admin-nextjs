import { Label } from "@radix-ui/react-dropdown-menu";
import React, { useState } from "react";

import DayInput from "./DayInput";
import MonthInput from "./MonthInput";
import YearInput from "./YearInput";

const DateOfBirthInput = ({ isEditProfile }: { isEditProfile: boolean }) => {
  const [currentDay, setCurrentDay] = useState("");
  const [currentMonth, setCurrentMonth] = useState("");
  const [currentYear, setCurrentYear] = useState("");

  const handleMonthChange = (value: string) => {
    setCurrentMonth(value);
  };

  const handleDayChange = (value: string) => {
    setCurrentDay(value);
  };

  const handleYearChange = (value: string) => {
    setCurrentYear(value);
  };

  return (
    <div className="flex gap-4">
      <div className="space-y-2">
        <Label className="m-0 text-sm text-neutral-500">Month</Label>
        <MonthInput
          value={currentMonth}
          onChange={handleMonthChange}
          disabled={!isEditProfile}
        />
      </div>
      <div className="space-y-2">
        <Label className="m-0 text-sm text-neutral-500">Day</Label>
        <DayInput
          value={currentDay}
          onChange={handleDayChange}
          disabled={!isEditProfile}
        />
      </div>
      <div className="space-y-2">
        <Label className="m-0 text-sm text-neutral-500">Year</Label>
        <YearInput
          value={currentYear}
          onChange={handleYearChange}
          disabled={!isEditProfile}
        />
      </div>
    </div>
  );
};

export default DateOfBirthInput;
