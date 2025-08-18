import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { usePathname, useSearchParams } from "next/navigation";
import { useCallback } from "react";

import { cn } from "@/utils";

import { PaginationCustom } from ".";

interface Props {
  total: number;
}

export const PobBrickPagination = (props: Props) => {
  const { total } = props;

  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get("offset")) || 1;
  const limit = Number(searchParams.get("rows")) || 10;

  const totalPages = Math.ceil(total / limit);

  const updateQuery = useCallback(
    (value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set("offset", value);
      } else {
        params.delete("offset");
      }

      return pathname + "?" + params.toString();
    },
    [pathname, searchParams],
  );

  return (
    <PaginationCustom
      totalPages={totalPages}
      currentPage={currentPage}
      iconPrevious={
        <ChevronLeftIcon
          className={cn(currentPage <= 1 ? "text-neutral-300" : "text-black")}
        />
      }
      backLink={updateQuery(Math.max(currentPage - 1, 1).toString())}
      classNameIconPrevious={cn(
        "aspect-square rounded-full",
        "h-8 w-8",
        "solid border-[1px]",
        currentPage <= 1
          ? "cursor-not-allowed border-neutral-300"
          : "border-black",
      )}
      classNamePage={cn(
        "aspect-square rounded-full",
        "h-8 w-8",
        "border-transparent",
        "text-neutral-500",
      )}
      itemLink={(page: number) => updateQuery(page.toString())}
      classNamePageActive="bg-primary text-black"
      iconNext={
        <ChevronRightIcon
          className={cn(
            currentPage >= totalPages ? "text-neutral-300" : "text-black",
          )}
        />
      }
      nextLink={updateQuery(Math.max(currentPage + 1, 1).toString())}
      classNameIconNext={cn(
        "aspect-square rounded-full",
        "h-8 w-8",
        "solid border-[1px]",
        currentPage >= totalPages
          ? "cursor-not-allowed border-neutral-300"
          : "border-black",
      )}
    />
  );
};
