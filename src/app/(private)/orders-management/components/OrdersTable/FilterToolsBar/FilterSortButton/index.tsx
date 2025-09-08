import { ArrowDownWideNarrow } from "lucide-react";

import { ButtonCustom } from "@/components/common/form/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/DropdownMenu";
import { cn } from "@/utils";

import { sortByOptions } from "./constants";

interface FilterSortButtonProps {
  value: string;
  // eslint-disable-next-line no-unused-vars
  onChange: (value: string) => void;
}

export const FilterSortButton = (props: FilterSortButtonProps) => {
  const { value, onChange } = props;

  const handleSortChange = (value: string) => {
    onChange(value);
  };

  const handleClear = () => {
    onChange("");
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <ButtonCustom
          variant="outline"
          className={cn(
            "h-14 w-12 border-neutral-200 bg-transparent shadow-none ring-0",
            "data-[state=open]:bg-neutral-black data-[state=open]:text-neutral-white",
            "hover:bg-neutral-100 focus-visible:ring-0",
          )}
        >
          <ArrowDownWideNarrow />
        </ButtonCustom>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="border-neutral-100"
      >
        <DropdownMenuLabel>Sort by</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={value} onValueChange={handleSortChange}>
          {sortByOptions.map(({ label, value }, index) => (
            <DropdownMenuRadioItem
              key={index}
              value={value}
              className="capitalize"
            >
              {label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />

        <div className="flex justify-end p-2">
          <ButtonCustom variant="ghost" size="sm" onClick={handleClear}>
            Clear
          </ButtonCustom>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
