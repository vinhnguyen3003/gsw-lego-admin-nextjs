import { ReadonlyURLSearchParams } from "next/navigation";

export const urlQueryParams = (
  searchParams: ReadonlyURLSearchParams,
  pathname: string,
  key: string,
  value: string,
) => {
  const params = new URLSearchParams(searchParams.toString());
  if (value) {
    params.set(key, value);
  } else {
    params.delete(key);
  }

  return pathname + "?" + params.toString();
};
