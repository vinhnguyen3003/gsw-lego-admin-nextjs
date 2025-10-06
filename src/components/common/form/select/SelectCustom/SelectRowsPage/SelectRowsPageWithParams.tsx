"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

import { DEFAULT_PAGE_SIZE } from "@/constants/common";
import { QUERY_PARAMS } from "@/constants/query";
import { newAndClearQueryParams } from "@/helpers/urlSearchParams";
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
  const searchParamsValue =
    searchParams.get(QUERY_PARAMS.ROWS) || DEFAULT_PAGE_SIZE.toString();

  const updateQuery = useCallback(
    (value: string) => {
      newAndClearQueryParams(value, pathname, router);
    },
    [router, pathname],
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
