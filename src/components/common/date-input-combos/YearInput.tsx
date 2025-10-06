import { KeyboardEvent } from "react";

import { InputCustom } from "../form/input/InputCustom";

const MAX_LENGTH_YEAR_INPUT = 4;
const MAX_YEAR = 2100;
const MIN_YEAR = 1940;

const YearInput = ({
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

    if (inputValue.length <= MAX_LENGTH_YEAR_INPUT) {
      onChange(event.target.value);
    }
  };

  const handleBlurInput = () => {
    let parsedValue = Number(value);
    if (parsedValue > MAX_YEAR || parsedValue < MIN_YEAR)
      parsedValue = MIN_YEAR;

    onChange(String(parsedValue));
  };

  const handlePreventKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (["+", "-", "."].includes(e.key)) e.preventDefault();
  };

  return (
    <InputCustom
      placeholder="YYYY"
      type="number"
      value={value}
      className="placeholder:text-gray400 h-[46px] rounded-lg py-3 placeholder:text-base"
      onChange={handleChange}
      onBlur={handleBlurInput}
      onKeyDown={handlePreventKey}
      min={1}
      maxLength={4}
      onWheel={(e) => (e.target as HTMLElement).blur()}
      disabled={disabled}
    />
  );
};

export default YearInput;
