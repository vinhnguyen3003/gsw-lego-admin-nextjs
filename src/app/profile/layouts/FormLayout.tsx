import React, { ReactNode } from "react";
import { FormProvider, UseFormReturn } from "react-hook-form";

import { ButtonCustom } from "@/components/common/form/button";

import { IBasicInfo } from "../hooks";

interface FormLayoutProps {
  form: UseFormReturn<IBasicInfo>;
  children: ReactNode;
  isEditing: boolean;
  onEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
}

const FormLayout: React.FC<FormLayoutProps> = ({
  form,
  children,
  isEditing,
  onEdit,
  onSave,
  onCancel,
}) => {
  return (
    <FormProvider {...form}>
      <div className="flex w-full flex-col gap-8">
        <form onSubmit={onSave}>
          {children}
          {isEditing ? (
            <div className="flex w-1/2 gap-4">
              <ButtonCustom
                onClick={onCancel}
                className="bg-neutral-300 text-white hover:bg-neutral-200"
              >
                Cancel
              </ButtonCustom>
              <ButtonCustom type="submit">Save</ButtonCustom>
            </div>
          ) : (
            <ButtonCustom onClick={onEdit}>Edit</ButtonCustom>
          )}
        </form>
      </div>
    </FormProvider>
  );
};

export default FormLayout;
