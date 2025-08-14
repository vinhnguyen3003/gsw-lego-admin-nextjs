"use client";

import { SubmitButton } from "@/components/common/form/button/SubmitButton";
import { Form } from "@/components/ui/Form";

import { ProfileForm } from "./components/ProfileForm";
import { useProfileViewForm } from "./hooks/useProfileViewForm";

export default function ProfileDetail() {
  const { form, onSubmit } = useProfileViewForm();
  const { handleSubmit } = form;

  return (
    <main>
      <Form {...form}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <ProfileForm
            form={form}
            disabled
            renderButtonForm={<SubmitButton title="Edit" />}
          />
        </form>
      </Form>
    </main>
  );
}
