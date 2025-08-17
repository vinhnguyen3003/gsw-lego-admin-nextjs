import { CheckboxProps } from "@radix-ui/react-checkbox";
import { Label } from "@radix-ui/react-label";

import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { cn } from "@/utils";

import { CheckboxCustom } from ".";

export interface CheckboxWithTextProps {
  id: string;
  name: string;
  label: string;
  description?: string;
  className?: string;
  classNameLabel?: string;
  classNameDescription?: string;
  checkBoxProps?: CheckboxProps;
}

export const CheckboxWithText = (props: CheckboxWithTextProps) => {
  const {
    id,
    name,
    label,
    description,
    className,
    classNameDescription = "text-sm text-neutral-500",
    classNameLabel = "text-black font-medium text-base",
    checkBoxProps,
  } = props;
  return (
    <FlexLayout gap="gap-2" alignItems="start">
      <CheckboxCustom
        id={id}
        name={name}
        className={className}
        {...checkBoxProps}
      />
      <div className="grid gap-2">
        <Label htmlFor={id} className={cn(classNameLabel)}>
          {label}
        </Label>
        {description && (
          <p className={cn(classNameDescription)}>{description}</p>
        )}
      </div>
    </FlexLayout>
  );
};
