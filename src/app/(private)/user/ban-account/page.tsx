"use client";
import React from "react";

import { Form } from "@/components/ui/Form";

import BanAccountPageView from "./BanAccount";
import { IBanAccountProps, useBanAccount } from "./hooks/useBanAccount";

const BanAccount = () => {
  const { form, onSubmit } = useBanAccount();
  const { handleSubmit } = form;

  return (
    <Form {...form}>
      <form onSubmit={handleSubmit(onSubmit)} className="w-[600px]">
        <BanAccountPageView form={form} />
      </form>
    </Form>
  );
};

export default BanAccount;
