"use client";

import { ButtonCustom } from "@/components/common/form/button";
import {
  FormInputPassword,
  FormInputText,
} from "@/components/common/form/input/FormInput";
import { Form } from "@/components/ui/Form";

import { useLogin } from "../hooks";

export const LoginForm = () => {
  const { form, onSubmit, loading } = useLogin();

  const { control, handleSubmit } = form;

  return (
    <Form {...form}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex w-[365px] flex-col gap-6"
      >
        <FormInputText
          control={control}
          name="username"
          label="Username"
          inputProps={{
            placeholder: "Type here....",
          }}
        />
        <FormInputPassword
          control={control}
          name="password"
          label="Password"
          inputProps={{
            placeholder: "******",
          }}
        />

        <ButtonCustom
          variant="default"
          type="submit"
          disabled={loading}
          loading={loading}
        >
          <p className="text-base font-semibold text-black">Sign in</p>
        </ButtonCustom>
      </form>
    </Form>
  );
};
