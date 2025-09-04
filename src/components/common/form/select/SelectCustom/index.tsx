import { SelectProps } from "@radix-ui/react-select";
import { ChevronDownIcon } from "lucide-react";
import { ComponentProps, FC, ReactNode } from "react";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import { OptionType } from "@/types/select";
import { cn } from "@/utils";

export interface SelectCustomProps extends ComponentProps<FC<SelectProps>> {
  label?: string;
  placeholder?: string;
  options: OptionType[];
  value?: string;
  // eslint-disable-next-line no-unused-vars
  onChange?: (value: string) => void;
  classNameTrigger?: string;
  classNameContent?: string;
  classNameGroup?: string;
  defaultValue?: string;
  classNameLabel?: string;
  classNameSelectedItem?: string;
  prefixTriggerIcon?: ReactNode;
  suffixTriggerIcon?: ReactNode;
}

export const SelectCustom = (props: SelectCustomProps) => {
  const {
    options,
    classNameTrigger = "border-[1px] border-solid border-neutral-200",
    classNameContent,
    classNameGroup,
    classNameLabel,
    classNameSelectedItem,
    label,
    onChange,
    placeholder,
    value,
    defaultValue,
    prefixTriggerIcon,
    suffixTriggerIcon = <ChevronDownIcon className="size-5 text-black" />,
    ...rest
  } = props;
  return (
    <Select
      value={value}
      onValueChange={onChange}
      defaultValue={defaultValue}
      {...rest}
    >
      <SelectTrigger
        className={cn(classNameTrigger, "h-full w-full cursor-pointer")}
        suffixTriggerIcon={suffixTriggerIcon}
        prefixTriggerIcon={prefixTriggerIcon}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent className={cn(classNameContent)}>
        <SelectGroup className={cn(classNameGroup)}>
          {label && (
            <SelectLabel className={cn(classNameLabel)}>{label}</SelectLabel>
          )}
          {options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              className={cn(classNameSelectedItem, "cursor-pointer")}
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};
