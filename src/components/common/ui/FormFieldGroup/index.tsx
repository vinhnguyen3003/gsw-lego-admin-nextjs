import { ReactNode } from "react";

import { cn } from "@/utils";

import { FlexLayout } from "../FlexLayout";

interface Props {
  title: string;
  renderFields: ReactNode;
  classNameTitle?: string;
  classNameWrapper?: string;
  gap?: string;
  textStyle?: string;
}

export const FormFieldGroup = (props: Props) => {
  const {
    title,
    renderFields,
    classNameTitle,
    classNameWrapper,
    gap = "gap-4",
    textStyle = "text-base font-semibold",
  } = props;
  return (
    <section>
      <FlexLayout direction="column" className={cn(classNameWrapper, gap)}>
        <p className={cn(textStyle, classNameTitle)}>{title}</p>
        {renderFields}
      </FlexLayout>
    </section>
  );
};
