import { debounce } from "lodash-es";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChangeEvent, useCallback, useEffect, useMemo, useState } from "react";

import { InputSearch } from ".";

export const InputSearchWithParams = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchParamsValue = searchParams.get("keyword");

  const [keyword, setKeyword] = useState<string>("");

  useEffect(() => {
    if (!searchParamsValue) return;

    setKeyword(searchParamsValue);
  }, [searchParamsValue]);

  const updateQuery = useCallback(
    (value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      console.log(value);
      if (value) {
        params.set("keyword", value);
        params.delete("offset");
        params.delete("sort");
        params.delete("fromDate");
        params.delete("toDate");
      } else {
        params.delete("keyword");
      }

      router.push(pathname + "?" + params.toString(), { scroll: false });
    },
    [router, pathname, searchParams],
  );

  const debouncedUpdateQuery = useMemo(
    () => debounce(updateQuery, 500),
    [updateQuery],
  );

  return (
    <InputSearch
      onChange={(e: ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setKeyword(value);
        debouncedUpdateQuery(value);
      }}
      value={keyword}
    />
  );
};
