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

import { useGetAllCategories } from "../../hooks/useGetAllCategories";
import { useGetAllTagsByfilter } from "../../hooks/useGetAllTagsByFilter";
import InputImageZone from "../EditItemModal/EditItemForm/InputImageZone/InputImageZone";
import { useAddItem } from "./hooks/useAddItem";

interface props {
  onClose: () => void;
}

const AddItemForm = ({ onClose }: props) => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("");

  const {
    form,
    onSubmit,
    setPendingFileRef,
    handleActionImage,
    imageRef,
    onChangeFileInput,
    preview,
    fileData,
    onRemoveImage,
  } = useAddItem();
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

      setPendingFileRef(imageRef.current?.files?.[0]);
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
