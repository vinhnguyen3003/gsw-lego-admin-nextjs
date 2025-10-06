"use client";
import React from "react";

import { SubmitButton } from "@/components/common/form/button/SubmitButton";
import { FormTextarea } from "@/components/common/form/textarea/FormTextarea";
import { FormGroup } from "@/components/common/ui/FormGroup";
import { SkeletonCustom } from "@/components/common/ui/SkeletonCustom";
import { Form } from "@/components/ui/Form";

import { useNoteForm } from "./hooks/useNoteForm";

const NotePage = () => {
  const { form, onSubmit, isLoading, isSubmitting } = useNoteForm();
  const { handleSubmit, control } = form;

  if (isLoading) return <SkeletonCustom />;

  return (
    <Form {...form}>
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-[900px]">
        <FormGroup
          title="Note User"
          description="You can note anything."
          renderFormFieldGroup={
            <FormTextarea
              name="note"
              control={control}
              label="Note"
              textareaProps={{
                placeholder: "Type here....",
                classNameWrapper: "h-[400px]",
                classNameTextArea: "h-[350px]",
              }}
            />
          }
          renderButtonForm={
            <SubmitButton title="Save" type="submit" isLoading={isSubmitting} />
          }
        />
      </form>
    </Form>
  );
};

export default NotePage;
