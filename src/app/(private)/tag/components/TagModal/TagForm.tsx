import { ReactNode } from "react";
import { UseFormReturn } from "react-hook-form";

import { FormInputText } from "@/components/common/form/input/FormInput";
import { FormSelect } from "@/components/common/form/select/FormSelect";
import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { FormGroup } from "@/components/common/ui/FormGroup";
import { OptionType } from "@/types/select";

import { TagFormPayLoad } from "../../hooks/useCreateTag";

interface Props {
  form: UseFormReturn<TagFormPayLoad>;
  disabled?: boolean;
  renderButtonForm: ReactNode;
  categoryOptions: OptionType[];
}

export const TagForm = (props: Props) => {
  const { form, renderButtonForm, disabled, categoryOptions } = props;

  const { control } = form;
  return (
    <FormGroup
      classNameWrapper=""
      renderFormFieldGroup={
        <FlexLayout direction="column" gap="gap-4">
          <FormInputText
            control={control}
            name="i18n.en"
            label="English name"
            labelClassName="text-base"
            inputProps={{
              placeholder: "Type here....",
              disabled,
            }}
          />
          {/* <FormInputText
            control={control}
            name="i18n.vi"
            label="VietNamese name"
            labelClassName="text-base"
            inputProps={{
              placeholder: "Type here....",
              disabled,
            }}
          /> */}

          <FormSelect
            control={control}
            name="categoryId"
            label="Select category"
            options={categoryOptions}
            selectProps={{
              placeholder: "Select category",
              options: categoryOptions,
            }}
          />
        </FlexLayout>
      }
      renderButtonForm={renderButtonForm}
    />
  );
};
