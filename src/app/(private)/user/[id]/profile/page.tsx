"use client";

import { SubmitButton } from "@/components/common/form/button/SubmitButton";
import { Form } from "@/components/ui/Form";

import { useProfileViewForm } from "./hooks/useProfileViewForm";
import { ProfileForm } from "./ProfileForm";

export default function ProfileDetail() {
  const { form, onSubmit } = useProfileViewForm();
  const { handleSubmit } = form;

  return (
    <Form {...form}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <ProfileForm
          form={form}
          disabled
          renderButtonForm={<SubmitButton title="Edit" />}
        />
      </form>
    </Form>
  );
}
