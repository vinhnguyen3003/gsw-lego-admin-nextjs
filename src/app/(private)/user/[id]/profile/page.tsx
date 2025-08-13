"use client";

import { SubmitButton } from "@/components/common/form/button/SubmitButton";
import { Form } from "@/components/ui/Form";

import { ProfileForm } from "./components/ProfileForm";
import { useEditProfile } from "./hooks/useEditProfile";

export default function ProfileDetail() {
  const { form, onSubmit } = useEditProfile();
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
