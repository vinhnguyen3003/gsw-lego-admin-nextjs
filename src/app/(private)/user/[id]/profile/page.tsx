"use client";

import { SubmitButton } from "@/components/common/form/button/SubmitButton";
import { SkeletonCustom } from "@/components/common/ui/SkeletonCustom";
import { Form } from "@/components/ui/Form";

import { useProfileViewForm } from "./hooks/useProfileViewForm";
import { ProfileForm } from "./ProfileForm";

export default function ProfileDetail() {
  const { form, onSubmit, isLoading } = useProfileViewForm();
  const { handleSubmit } = form;

  return (
    <Form {...form}>
      <form onSubmit={handleSubmit(onSubmit)}>
        {isLoading ? (
          <SkeletonCustom width="w-[600px]" />
        ) : (
          <ProfileForm
            form={form}
            disabled
            renderButtonForm={<SubmitButton title="Edit" />}
          />
        )}
      </form>
    </Form>
  );
}
