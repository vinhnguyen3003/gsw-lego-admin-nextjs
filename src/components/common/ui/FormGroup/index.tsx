import { ReactNode } from "react";

import { cn } from "@/utils";

import { FlexLayout } from "../FlexLayout";

interface FormFieldGroupProps {
  title?: string;
  description?: string;
  renderFormFieldGroup: ReactNode;
  renderButtonForm?: ReactNode;
  classNameTitle?: string;
  classNameWrapper?: string;
  classNameFormHeader?: string;
  gap?: string;
  textStyle?: string;
}

export const FormGroup = (props: FormFieldGroupProps) => {
  const {
    title,
    description,
    renderFormFieldGroup,
    renderButtonForm,
    classNameTitle,
    classNameWrapper = "bg-white p-6 rounded-lg",
    gap = "gap-10",
    textStyle = "text-2xl font-semibold text-neutral-700",
    classNameFormHeader = "gap-2",
  } = props;
  return (
    <article>
      <FlexLayout direction="column" className={cn(classNameWrapper, gap)}>
        {description ? (
          <FormGroupHeader
            title={title}
            classNameFormHeader={classNameFormHeader}
            classNameTitle={classNameTitle}
            description={description}
          />
        ) : (
          <h2 className={cn(textStyle, classNameTitle)}>{title}</h2>
        )}

        {renderFormFieldGroup}

        {renderButtonForm}
      </FlexLayout>
    </article>
  );
};

type FormGroupHeaderProps = Pick<
  FormFieldGroupProps,
  | "textStyle"
  | "classNameTitle"
  | "title"
  | "description"
  | "classNameFormHeader"
>;

const FormGroupHeader = (props: FormGroupHeaderProps) => {
  const { title, classNameTitle, description, textStyle, classNameFormHeader } =
    props;
  return (
    <FlexLayout direction="column" className={cn(classNameFormHeader)}>
      <h2 className={cn(textStyle, classNameTitle)}>{title}</h2>
      <p>{description}</p>
    </FlexLayout>
  );
};
