import { CheckboxProps } from "@radix-ui/react-checkbox";

import { Checkbox } from "@/components/ui/Checkbox";
import { cn } from "@/utils";

interface Props extends CheckboxProps {
  className?: string;
}

export const CheckboxCustom = (props: Props) => {
  const { className, ...rest } = props;
  return (
    <Checkbox
      className={cn(
        className,
        "border-[1px] border-solid border-black shadow-xs transition-shadow outline-none",
        "rounded-[4px]",
        "transition-all duration-200 ease-in",
        "data-[state=checked]:text-primary-foreground data-[state=checked]:border-black data-[state=checked]:bg-black",
        "size-5",
        "disabled:cursor-not-allowed disabled:opacity-50",
      )}
      {...rest}
    />
  );
};
