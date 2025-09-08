import { debounce } from "lodash-es";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChangeEvent, useCallback, useMemo, useState } from "react";

import { InputSearch } from ".";

interface InputSearchWithParamsProps {
  queryParamToClear?: string | string[];
}

export const InputSearchWithParams = (props: InputSearchWithParamsProps) => {
  const { queryParamToClear } = props;

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchParamsValue = searchParams.get("keyword");

  const [keyword, setKeyword] = useState<string>(searchParamsValue || "");

  const updateQuery = useCallback(
    (value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set("keyword", value);
        params.delete("offset");
        params.delete("rows");
        params.delete("fromDate");
        params.delete("toDate");

        if (queryParamToClear) {
          if (Array.isArray(queryParamToClear)) {
            queryParamToClear.forEach((param) => params.delete(param));
          } else {
            params.delete(queryParamToClear);
          }
        }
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
