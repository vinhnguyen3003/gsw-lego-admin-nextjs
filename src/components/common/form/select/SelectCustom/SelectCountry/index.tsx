import ReactFlagsSelect from "react-flags-select";
import { OnSelect } from "react-flags-select/build/types";

import { cn } from "@/utils";

interface SelectCountryProps {
  selected: string;
  onSelect: OnSelect;
  disabled?: boolean;
}

export const SelectCountryCustom = (props: SelectCountryProps) => {
  const { onSelect, selected, disabled } = props;

  return (
    <ReactFlagsSelect
      selected={selected}
      onSelect={onSelect}
      className={cn(
        "w-full rounded-lg bg-white !pb-0",
        "!placeholder:text-base placeholder:text-gray-400",
      )}
      selectButtonClassName={cn(
        "!rounded-lg h-12",
        "disabled:!border-0 disabled:!border-transparent",
        "disabled:!bg-neutral-50",
      )}
      placeholder="Select Country"
      searchable
      disabled={disabled}
    />
  );
};
