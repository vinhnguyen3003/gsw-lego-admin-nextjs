import { ChangeEvent, ReactNode, RefObject } from "react";
import { UseFormReturn } from "react-hook-form";

import { FormInputText } from "@/components/common/form/input/FormInput";
import { FormSelect } from "@/components/common/form/select/FormSelect";
import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { FormGroup } from "@/components/common/ui/FormGroup";
import { Label } from "@/components/ui/Label";
import { OptionType } from "@/types/select";

import { CharacterPartItemFormPayload } from "../../hooks/useCreateConfigItem";
import InputImageZone from "../EditItemModal/EditItemForm/InputImageZone/InputImageZone";

interface Props {
  form: UseFormReturn<CharacterPartItemFormPayload>;
  disabled?: boolean;
  renderButtonForm: ReactNode;
  categoryOptions: OptionType[];
  tagOptions: OptionType[];
  preview: string[];
  // eslint-disable-next-line no-unused-vars
  onRemoveImage: (indexRemove: number) => void;
  handleActionImage: () => void | null;
  // eslint-disable-next-line no-unused-vars
  onChangeFileInput: (e: ChangeEvent<HTMLInputElement>) => void;
  imageRef: RefObject<HTMLInputElement | null>;
}

export const ConfigItemForm = (props: Props) => {
  const {
    form,
    renderButtonForm,
    disabled,
    categoryOptions,
    tagOptions,
    handleActionImage,
    imageRef,
    onChangeFileInput,
    onRemoveImage,
    preview,
  } = props;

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
          <FormInputText
            control={control}
            name="i18n.vi"
            label="VietNamese name"
            labelClassName="text-base"
            inputProps={{
              placeholder: "Type here....",
              disabled,
            }}
          />

          <FlexLayout direction="column" gap="gap-4">
            <Label className="text-base font-semibold">Part Selection</Label>
            <FlexLayout direction="column" gap="gap-4">
              <FlexLayout justifyContent="between" alignItems="center">
                <Label className="text-neutral-500">Select Category</Label>

                <FormSelect
                  control={control}
                  name="categoryId"
                  options={categoryOptions}
                  selectProps={{
                    placeholder: "Select category",
                    options: categoryOptions,
                  }}
                />
              </FlexLayout>

              <FlexLayout justifyContent="between" alignItems="center">
                <Label className="text-neutral-500">Select Tag</Label>

                <FormSelect
                  control={control}
                  name="tagId"
                  options={tagOptions}
                  selectProps={{
                    placeholder: "Select category",
                    options: tagOptions,
                  }}
                />
              </FlexLayout>
            </FlexLayout>
          </FlexLayout>

          <FlexLayout direction="column" gap="gap-4">
            <Label className="text-base font-semibold">Image Upload</Label>
            <InputImageZone
              handleActionImage={handleActionImage}
              onChangeFileInput={onChangeFileInput}
              onRemoveImage={onRemoveImage}
              preview={preview}
              imageRef={imageRef}
            />
          </FlexLayout>
        </FlexLayout>
      }
      renderButtonForm={renderButtonForm}
    />
  );
};
