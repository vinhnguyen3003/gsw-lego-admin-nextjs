import { ReactNode } from "react";
import { UseFormReturn } from "react-hook-form";

import { ModalCustom } from "@/components/common/ui/Modal/ModalCustom";
import { Form } from "@/components/ui/Form";
import { OptionType } from "@/types/select";
import { cn } from "@/utils";

import { TagFormPayLoad } from "../../hooks/useCreateTag";
import { TagForm } from "./TagForm";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  form: UseFormReturn<TagFormPayLoad>;
  renderButtonForm: ReactNode;
  // eslint-disable-next-line no-unused-vars
  onSubmit: (data: TagFormPayLoad) => Promise<void>;
  disabled?: boolean;
  categoryOptions: OptionType[];
}

export const TagModal = (props: Props) => {
  const {
    isOpen,
    onClose,
    form,
    renderButtonForm,
    disabled,
    onSubmit,
    categoryOptions,
  } = props;

  const { handleSubmit } = form;

  return (
    <ModalCustom
      isOpen={isOpen}
      onClose={onClose}
      titleModal="Add tag"
      classNameContent={cn("max-w-[600px] bg-white", "gap-6 lg:gap-10")}
      renderBody={
        <Form {...form}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <TagForm
              form={form}
              renderButtonForm={renderButtonForm}
              disabled={disabled}
              categoryOptions={categoryOptions}
            />
          </form>
        </Form>
      }
    />
  );
};
