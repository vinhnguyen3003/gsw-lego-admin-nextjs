import { KeyboardEvent } from "react";

import { padZero } from "@/utils/string";

import { InputCustom } from "../form/input/InputCustom";

const MAX_DAY_IN_MONTH = 31;

const DayInput = ({
  onChange,
  value,
  disabled,
}: {
  value: string;
  // eslint-disable-next-line no-unused-vars
  onChange: (value: string) => void;
  disabled?: boolean;
}) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = event.target.value;

    if (inputValue.length <= 2) {
      onChange(event.target.value);
    }
  };

  const handleBlurInput = () => {
    let parsedValue = Number(value);
    if (parsedValue > MAX_DAY_IN_MONTH) parsedValue = MAX_DAY_IN_MONTH;
    if (parsedValue < 1) parsedValue = 1;

    onChange(padZero(parsedValue));
  };

  const handlePreventKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (["+", "-", "."].includes(e.key)) e.preventDefault();
  };

  return (
    <InputCustom
      placeholder="DD"
      type="number"
      value={value}
      className="placeholder:text-gray400 h-[46px] rounded-lg py-3 placeholder:text-base"
      onChange={handleChange}
      onBlur={handleBlurInput}
      onKeyDown={handlePreventKey}
      min={1}
      maxLength={2}
      onWheel={(e) => (e.target as HTMLElement).blur()}
      disabled={disabled}
    />
  );
};

export default DayInput;
