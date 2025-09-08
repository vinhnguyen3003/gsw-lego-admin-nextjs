"use client";
import React from "react";

import { InputSearch } from "@/components/common/form/input/InputCustom/InputSearch";
import { DateRangePicker } from "@/components/common/ui/DateRangePicker";
import { FlexLayout } from "@/components/common/ui/FlexLayout";

import ItemList from "./ItemList/ItemList";

export default function ConfigItem() {
  return (
    <>
      <main>
        <FlexLayout direction="column" gap="gap-6">
          <FlexLayout gap="gap-6">
            <InputSearch classNameWrapper="w-auto" />

            <DateRangePicker />
          </FlexLayout>

          <ItemList />
        </FlexLayout>
      </main>
    </>
  );
}
