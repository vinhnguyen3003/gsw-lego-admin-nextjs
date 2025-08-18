"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

import { OptionType } from "@/types/select";

import { SelectRowsPage } from ".";

const optionList: OptionType[] = [
  { value: "10", label: "10" },
  { value: "20", label: "20" },
  { value: "50", label: "50" },
  { value: "100", label: "100" },
];

export const SelectRowsPageWithParams = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchParamsValue = searchParams.get("rows") || "10";

  const updateQuery = useCallback(
    (value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set("rows", value);
      } else {
        params.delete("rows");
      }

      router.push(pathname + "?" + params.toString(), { scroll: false });
    },
    [router, pathname, searchParams],
  );

  return (
    <SelectRowsPage
      classNameWrapper="max-w-[162px]"
      onValueChange={(value) => {
        updateQuery(value);
      }}
      options={optionList}
      value={searchParamsValue}
    />
  );
};
