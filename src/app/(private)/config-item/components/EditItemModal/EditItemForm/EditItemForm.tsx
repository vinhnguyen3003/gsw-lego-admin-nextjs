"use client";
import { Label } from "@radix-ui/react-dropdown-menu";
import React from "react";

import { ButtonCustom } from "@/components/common/form/button";
import { FormInputText } from "@/components/common/form/input/FormInput";
import { FormSelect } from "@/components/common/form/select/FormSelect";
import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { FormGroup } from "@/components/common/ui/FormGroup";
import { Form } from "@/components/ui/Form";

import { PART_CATEGORIES, PART_SELECTION } from "../../../constants";
import { useEditItem } from "./hooks/useEditItem";

const FAKE_DATA_PART_OPTIONS = [
  {
    value: PART_SELECTION.BODIES,
    label: PART_SELECTION.BODIES,
  },
  {
    value: PART_SELECTION.HEADS,
    label: PART_SELECTION.HEADS,
  },
  {
    value: PART_SELECTION.LEGS,
    label: PART_SELECTION.LEGS,
  },
];

const FAKE_DATA_CATEGORY_OPTIONS = [
  {
    value: PART_CATEGORIES.CASUAL,
    label: PART_CATEGORIES.CASUAL,
  },
  {
    value: PART_CATEGORIES.UNCASUAL,
    label: PART_CATEGORIES.UNCASUAL,
  },
];

interface props {
  onClose: () => void;
}

const EditItemForm = ({ onClose }: props) => {
  const { form, onSubmit } = useEditItem();
  const { handleSubmit, control } = form;
  return (
    <Form {...form}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <FormGroup
          title="Edit Item"
          renderFormFieldGroup={
            <FlexLayout direction="column" gap="gap-10">
              <FormInputText
                label="Item name"
                name="name"
                control={control}
                inputProps={{ placeholder: "Type here...." }}
                labelClassName="font-semibold  text-base"
              />
              <FlexLayout direction="column" gap="gap-4">
                <Label className="text-base font-semibold">
                  Part Selection
                </Label>
                <FlexLayout direction="column" gap="gap-4">
                  <FlexLayout justifyContent="between" alignItems="center">
                    <Label className="text-neutral-500">Select Part</Label>
                    <div className="w-1/2">
                      <FormSelect
                        name="part"
                        control={control}
                        options={FAKE_DATA_PART_OPTIONS}
                      />
                    </div>
                  </FlexLayout>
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
                </FlexLayout>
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
