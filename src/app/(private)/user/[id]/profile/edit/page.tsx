"use client";

import { useParams, useRouter } from "next/navigation";

import { CancelButton } from "@/components/common/form/button/CancelButton";
import { SubmitButton } from "@/components/common/form/button/SubmitButton";
import { SkeletonCustom } from "@/components/common/ui/SkeletonCustom";
import { Form } from "@/components/ui/Form";

import { ProfileForm } from "../ProfileForm";
import { useEditProfile } from "./hooks";

export default function EditProfileDetail() {
  const router = useRouter();

  const { id } = useParams();

  const { form, onSubmit, isLoading, isSubmitting } = useEditProfile();
  const { handleSubmit } = form;

  const handleCancel = () => {
    router.push(`/user/${id}/profile`);
  };

  return (
    <main>
      <Form {...form}>
        <form onSubmit={handleSubmit(onSubmit)}>
          {isLoading ? (
            <SkeletonCustom width="w-[600px]" />
          ) : (
            <ProfileForm
              form={form}
              renderButtonForm={
                <div className="grid grid-cols-2 gap-4">
                  <CancelButton
                    title="Cancel"
                    onClick={handleCancel}
                    type="button"
                  />
                  <SubmitButton
                    title="Save"
                    type="submit"
                    isLoading={isSubmitting}
                  />
                </div>
              }
            />
          )}
        </form>
      </Form>
    </main>
  );
}
