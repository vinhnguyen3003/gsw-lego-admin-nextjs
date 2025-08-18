"use client";
// import { Plus } from "lucide-react";
import React from "react";

// import { ButtonCustom } from "@/components/common/form/button";
import { InputSearch } from "@/components/common/form/input/InputCustom/InputSearch";
import { DateRangePicker } from "@/components/common/ui/DateRangePicker";
import { FlexLayout } from "@/components/common/ui/FlexLayout";

import { AdminHeader } from "../components/AdminHeader";
import ItemList from "./components/ItemList/ItemList";

const ConfigItem = () => {
  return (
    <>
      <AdminHeader titlePage="Config Item" />
      <main>
        <FlexLayout direction="column" gap="gap-6">
          <FlexLayout gap="gap-6">
            <InputSearch classNameWrapper="max-w-[640px]" />
            <DateRangePicker />
            {/* <ButtonCustom className="max-w-[136px]">
              <Plus />
              <p>Add item</p>
            </ButtonCustom> */}
          </FlexLayout>
          <ItemList />
        </FlexLayout>
      </main>
    </>
  );
};

export default ConfigItem;
