"use client";
import { Label } from "@radix-ui/react-label";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

import { ButtonCustom } from "@/components/common/form/button";
import { FormInputText } from "@/components/common/form/input/FormInput";
import { FormSelect } from "@/components/common/form/select/FormSelect";
import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { FormGroup } from "@/components/common/ui/FormGroup";
import { Form } from "@/components/ui/Form";
import { useUploadWithPreview } from "@/hooks/files/useUploadWithPreview";
import { CategoryType, GetTagsByFilterType } from "@/types/items/items.type";

import InputImageZone from "../EditItemModal/EditItemForm/InputImageZone/InputImageZone";
import { useGetAllCategories } from "../hooks/useGetAllCategories";
import { useGetAllTagsByfilter } from "../hooks/useGetAllTagsByFilter";
import { useAddItem } from "./hooks/useAddItem";

interface props {
  onClose: () => void;
}

const AddItemForm = ({ onClose }: props) => {
  const [initialImages] = useState<string[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("");

  const {
    handleActionImage,
    imageRef,
    onChangeFileInput,
    preview,
    fileData,
    onRemoveImage,
  } = useUploadWithPreview(initialImages);

  const { form, onSubmit, setPendingFile } = useAddItem();
  const { handleSubmit, control } = form;

  const { categories } = useGetAllCategories();
  const { tags } = useGetAllTagsByfilter({ groupBy: "category" });

  const categoryOptions = categories.rows.map((category: CategoryType) => ({
    value: category._id,
    label: category.metadata.i18n.en,
  }));

  const getTagOptions = () => {
    if (!selectedCategoryId) return [];

    const categoryTags = tags.find(
      (tagGroup: GetTagsByFilterType) =>
        tagGroup.categoryId === selectedCategoryId,
    );

    if (!categoryTags) return [];

    return categoryTags.tags.map((tag) => ({
      value: tag.id,
      label: tag.metadata.i18n.en,
    }));
  };

  const tagOptions = getTagOptions();

  const watchedCategory = form.watch("categoryId");
  useEffect(() => {
    if (watchedCategory) {
      setSelectedCategoryId(watchedCategory);
    }
  }, [watchedCategory, form]);

  const handleAddItemButton = async () => {
    try {
      if (!fileData.length) {
        toast.error("Please upload an image");
        return;
      }

      setPendingFile(fileData[0]);
      await onSubmit();

      onClose();
    } catch (err) {
      console.error("Failed to add item:", err);
    }
  };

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

              <FormInputText
                label="English Title"
                name="i18n.en"
                control={control}
                inputProps={{ placeholder: "Type here...." }}
                labelClassName="font-semibold text-base"
              />

              <FormInputText
                label="Vietnamese Title"
                name="i18n.vi"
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
                        name="categoryId"
                        control={control}
                        options={categoryOptions}
                      />
                    </div>
                  </FlexLayout>

                  <FlexLayout justifyContent="between" alignItems="center">
                    <Label className="text-neutral-500">Select Tag</Label>
                    <div className="w-1/2">
                      <FormSelect
                        name="tagIds.0"
                        control={control}
                        options={tagOptions}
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
            <ButtonCustom onClick={handleAddItemButton}>Add item</ButtonCustom>
          }
        />
      </form>
    </Form>
  );
};

export default AddItemForm;
