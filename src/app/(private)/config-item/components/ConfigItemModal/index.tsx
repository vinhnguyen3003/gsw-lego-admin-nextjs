import { ChangeEvent, ReactNode, RefObject } from "react";
import { UseFormReturn } from "react-hook-form";

import { ModalCustom } from "@/components/common/ui/Modal/ModalCustom";
import { Form } from "@/components/ui/Form";
import { OptionType } from "@/types/select";
import { cn } from "@/utils";

import { CharacterPartItemFormPayload } from "../../hooks/useCreateConfigItem";
import { ConfigItemForm } from "./ConfigItemForm";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  form: UseFormReturn<CharacterPartItemFormPayload>;
  renderButtonForm: ReactNode;
  // eslint-disable-next-line no-unused-vars
  onSubmit: (data: CharacterPartItemFormPayload) => Promise<void>;
  disabled?: boolean;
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

export const ConfigItemModal = (props: Props) => {
  const {
    isOpen,
    onClose,
    form,
    renderButtonForm,
    disabled,
    onSubmit,
    categoryOptions,
    tagOptions,
    handleActionImage,
    imageRef,
    onChangeFileInput,
    onRemoveImage,
    preview,
  } = props;

  const { handleSubmit } = form;

  return (
    <ModalCustom
      isOpen={isOpen}
      onClose={onClose}
      titleModal="Edit item"
      classNameContent={cn("max-w-[600px] bg-white", "gap-6 lg:gap-10")}
      renderBody={
        <Form {...form}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <ConfigItemForm
              form={form}
              renderButtonForm={renderButtonForm}
              disabled={disabled}
              categoryOptions={categoryOptions}
              tagOptions={tagOptions}
              handleActionImage={handleActionImage}
              imageRef={imageRef}
              onChangeFileInput={onChangeFileInput}
              onRemoveImage={onRemoveImage}
              preview={preview}
            />
          </form>
        </Form>
      }
    />
  );
};
