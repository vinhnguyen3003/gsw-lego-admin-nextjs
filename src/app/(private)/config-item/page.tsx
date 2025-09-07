"use client";
import { PlusIcon } from "lucide-react";
import React from "react";

import { ButtonCustom } from "@/components/common/form/button";
import { InputSearch } from "@/components/common/form/input/InputCustom/InputSearch";
import { DateRangePicker } from "@/components/common/ui/DateRangePicker";
import { FlexLayout } from "@/components/common/ui/FlexLayout";

import ItemList from "./ItemList/ItemList";

export default function ConfigItem() {
  return (
    <>
      <main>
        <FlexLayout direction="column" gap="gap-6">
          <FlexLayout gap="gap-6" className="flex-between">
            <InputSearch classNameWrapper="w-auto" />

            <DateRangePicker />
            <ButtonCustom prefixIcon={<PlusIcon />} className="w-32">
              Add item
            </ButtonCustom>
          </FlexLayout>

          <ItemList />
        </FlexLayout>
      </main>
    </>
  );
}
