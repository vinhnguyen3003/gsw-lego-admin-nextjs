"use client";
import { Label } from "@radix-ui/react-label";
import { Plus } from "lucide-react";
import React from "react";

import { ButtonCustom } from "@/components/common/form/button";
import { FormInputText } from "@/components/common/form/input/FormInput";
import { PodbrickInputFile } from "@/components/common/form/input/InputCustom/InputFile/PodbrickInputFile";
import { FormSelect } from "@/components/common/form/select/FormSelect";
import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { FormGroup } from "@/components/common/ui/FormGroup";
import { PreviewImageWithUpload } from "@/components/common/ui/PreviewImageWithUpload";
import { Form } from "@/components/ui/Form";
import { CATEGORY_VALUE, TAG_VALUE } from "@/constants/item";
import { useUploadWithPreview } from "@/hooks/files/useUploadWithPreview";
import { CATEGORY_NAME, TAG_NAME } from "@/types/item";

import { useEditItem } from "./hooks/useEditItem";
import InputImageZone from "./InputImageZone";

const FAKE_DATA_CATEGORY_OPTIONS = [
  {
    value: CATEGORY_VALUE[CATEGORY_NAME.HEADS],
    label: CATEGORY_NAME.HEADS,
  },
  {
    value: CATEGORY_VALUE[CATEGORY_NAME.LEGS],
    label: CATEGORY_NAME.LEGS,
  },
  {
    value: CATEGORY_VALUE[CATEGORY_NAME.BODIES],
    label: CATEGORY_NAME.BODIES,
  },
];

const FAKE_DATA_TAG_OPTIONS = [
  {
    value: TAG_VALUE[TAG_NAME.CASUAL],
    label: TAG_NAME.CASUAL,
  },
  {
    value: TAG_VALUE[TAG_NAME.UNCASUAL],
    label: TAG_NAME.UNCASUAL,
  },
];

interface props {
  onClose: () => void;
}

const EditItemForm = ({ onClose }: props) => {
  const { form, onSubmit } = useEditItem();
  const { handleSubmit, control } = form;

  const {
    handleActionImage,
    imageRef,
    onChangeFileInput,
    preview,
    onRemoveImage,
  } = useUploadWithPreview();

  return (
    <Form {...form}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <FormGroup
          classNameWrapper=""
          renderFormFieldGroup={
            <FlexLayout direction="column" gap="gap-10">
              <FormInputText
                label="Item name"
                name="name"
                control={control}
                inputProps={{ placeholder: "Type here...." }}
                labelClassName="font-semibold text-base"
              />

              <FlexLayout direction="column" gap="gap-4">
                <Label className="text-base font-semibold">
                  Part Selection
                </Label>
                <FlexLayout direction="column" gap="gap-4">
                  <FlexLayout justifyContent="between" alignItems="center">
                    <Label className="text-neutral-500">Select Category</Label>
                    <div className="w-1/2">
                      <FormSelect
                        name="category"
                        control={control}
                        options={FAKE_DATA_CATEGORY_OPTIONS}
                      />
                    </div>
                  </FlexLayout>

                  <FlexLayout justifyContent="between" alignItems="center">
                    <Label className="text-neutral-500">Select Tag</Label>
                    <div className="w-1/2">
                      <FormSelect
                        name="tag"
                        control={control}
                        options={FAKE_DATA_TAG_OPTIONS}
                      />
                    </div>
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
          renderButtonForm={
            <ButtonCustom onClick={onClose}>Edit item</ButtonCustom>
          }
        />
      </form>
    </Form>
  );
};

export default EditItemForm;
