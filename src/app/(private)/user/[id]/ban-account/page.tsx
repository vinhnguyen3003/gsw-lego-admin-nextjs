"use client";
import React from "react";

import { ButtonCustom } from "@/components/common/form/button";
import { FormCheckbox } from "@/components/common/form/checkbox/FormCheckbox";
import { FormInputText } from "@/components/common/form/input/FormInput";
import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { FormGroup } from "@/components/common/ui/FormGroup";
import { Form } from "@/components/ui/Form";
import { USER_STATUS } from "@/types/user/user.type";
import { cn } from "@/utils";

import { useBanAccount } from "./hooks/useBanAccount";

const BanAccountPage = () => {
  const { form, onSubmit, currentStatus } = useBanAccount();
  const { handleSubmit, control, watch } = form;

  const isBanAccount = watch("isBanAccount");

  return (
    <main>
      <Form {...form}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <FormGroup
            title="Ban Account"
            description="Please confirm that you want to lock the account. The user will not be able to access the system until you unlock it."
            renderFormFieldGroup={
              <FlexLayout direction="column" gap="gap-6">
                <FormInputText
                  name="username"
                  label="Username"
                  control={control}
                  inputProps={{ placeholder: "Type here....", disabled: true }}
                />
                <FormInputText
                  name="email"
                  label="Email"
                  control={control}
                  inputProps={{ placeholder: "Type here....", disabled: true }}
                />

                <FormCheckbox
                  name="isBanAccount"
                  control={control}
                  checkboxLabel={
                    currentStatus !== USER_STATUS.SUSPENDED
                      ? "I want to ban this account"
                      : "I want to unban this account"
                  }
                />
              </FlexLayout>
            }
            renderButtonForm={
              currentStatus !== USER_STATUS.SUSPENDED ? (
                <ButtonCustom
                  className={cn(
                    !isBanAccount ? "bg-neutral-300 hover:bg-neutral-300" : "",
                  )}
                  disabled={!isBanAccount}
                >
                  <p
                    className={cn(
                      "text-base font-semibold",
                      !isBanAccount ? "text-neutral-500" : "text-black",
                    )}
                  >
                    Ban account
                  </p>
                </ButtonCustom>
              ) : (
                <ButtonCustom
                  className={cn(
                    !isBanAccount
                      ? "bg-neutral-300 hover:bg-neutral-300"
                      : "bg-neutral-black hover:bg-neutral-700",
                  )}
                  disabled={!isBanAccount}
                >
                  <p
                    className={cn(
                      "text-base font-semibold",
                      !isBanAccount ? "text-neutral-500" : "text-white",
                    )}
                  >
                    Unban account
                  </p>
                </ButtonCustom>
              )
            }
          />
        </form>
      </Form>
    </main>
  );
};

export default BanAccountPage;
