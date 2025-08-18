"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import { SelectCustomProps } from "..";
import { SelectRowsPage } from ".";

interface Props extends SelectCustomProps {
  classNameWrapper?: string;
}

export const SelectRowsPageWithParams = (props: Props) => {
  const { classNameWrapper, options, ...rest } = props;

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchParamsValue = searchParams.get("rows");

  const [selectedRow, setSelectedRow] = useState<string>("10");

  useEffect(() => {
    if (!searchParamsValue) return;

    setSelectedRow(searchParamsValue);
  }, [searchParamsValue]);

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
      classNameWrapper={classNameWrapper}
      onValueChange={(value) => {
        setSelectedRow(value);
        updateQuery(value);
      }}
      options={options}
      {...rest}
      value={selectedRow}
    />
  );
};
