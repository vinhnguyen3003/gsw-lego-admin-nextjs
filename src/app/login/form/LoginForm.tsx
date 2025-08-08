"use client";

import {
  FormInputPassword,
  FormInputText,
} from "@/components/common/form/input/FormInput";
import { Button } from "@/components/ui/Button";
import { Form } from "@/components/ui/Form";

import { useLogin } from "../hooks";

export const LoginForm = () => {
  const { form, onSubmit } = useLogin();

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

        <Button
          variant="default"
          type="submit"
          className="mt-4 h-[44px] w-full cursor-pointer p-3"
        >
          <p className="text-base font-semibold text-black">Sign in</p>
        </Button>
      </form>
    </Form>
  );
};
