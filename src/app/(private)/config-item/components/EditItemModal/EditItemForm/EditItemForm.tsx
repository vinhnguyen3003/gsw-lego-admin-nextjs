"use client";
import { Label } from "@radix-ui/react-label";
import React, { useEffect, useState } from "react";

import { ButtonCustom } from "@/components/common/form/button";
import { FormInputText } from "@/components/common/form/input/FormInput";
import { FormSelect } from "@/components/common/form/select/FormSelect";
import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { FormGroup } from "@/components/common/ui/FormGroup";
import { Form } from "@/components/ui/Form";
import { useUploadWithPreview } from "@/hooks/files/useUploadWithPreview";
import { CategoryType, GetTagsByFilterType } from "@/types/items/items.type";

import { useGetAllCategories } from "../../../hooks/useGetAllCategories";
import { useGetAllTagsByfilter } from "../../../hooks/useGetAllTagsByFilter";
import { useEditItem } from "./hooks/useEditItem";
import { useItemIfo } from "./hooks/useItemInfo";
import InputImageZone from "./InputImageZone/InputImageZone";

interface props {
  id: string;
  onClose: () => void;
}

const EditItemForm = ({ onClose, id }: props) => {
  const { form, onSubmit } = useEditItem(id);
  const { itemInfo } = useItemIfo(id);
  const { handleSubmit, control } = form;

  const { categories } = useGetAllCategories();
  const { tags } = useGetAllTagsByfilter({ groupBy: "category" });

  const [initialImages, setInitialImages] = useState<string[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("");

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

  useEffect(() => {
    if (itemInfo?.image?.thumbnail) {
      setInitialImages([`/images/build-your-figs${itemInfo.image.thumbnail}`]);
    } else {
      setInitialImages([]);
    }
  }, [itemInfo]);

  useEffect(() => {
    if (itemInfo.categoryId) {
      setSelectedCategoryId(itemInfo.categoryId);
    }
  }, [itemInfo.categoryId]);

  const watchedCategory = form.watch("category");
  useEffect(() => {
    if (watchedCategory) {
      setSelectedCategoryId(watchedCategory);
    }
  }, [watchedCategory, form]);

  const {
    handleActionImage,
    imageRef,
    onChangeFileInput,
    preview,
    onRemoveImage,
  } = useUploadWithPreview(initialImages);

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
                        options={categoryOptions}
                      />
                    </div>
                  </FlexLayout>

                  <FlexLayout justifyContent="between" alignItems="center">
                    <Label className="text-neutral-500">Select Tag</Label>
                    <div className="w-1/2">
                      <FormSelect
                        name="tag"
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
            <ButtonCustom onClick={onClose}>Edit item</ButtonCustom>
          }
        />
      </form>
    </Form>
  );
};

export default EditItemForm;
