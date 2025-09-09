import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { usePathname, useSearchParams } from "next/navigation";

import { DEFAULT_PAGE_SIZE } from "@/constants/common";
import { QUERY_PARAMS } from "@/constants/query";
import { urlQueryParams } from "@/helpers/urlSearchParams";
import { cn } from "@/utils";

import { PaginationCustom } from ".";

interface Props {
  total: number;
}

export const PobBrickPagination = (props: Props) => {
  const { total } = props;

  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get(QUERY_PARAMS.OFFSET)) || 1;
  const limit =
    Number(searchParams.get(QUERY_PARAMS.ROWS)) || DEFAULT_PAGE_SIZE;

  const totalPages = Math.ceil(total / limit);

  return (
    <PaginationCustom
      totalPages={totalPages}
      currentPage={currentPage}
      iconPrevious={
        <ChevronLeftIcon
          className={cn(currentPage <= 1 ? "text-neutral-300" : "text-black")}
        />
      }
      backLink={
        currentPage <= 1
          ? undefined
          : urlQueryParams(
              searchParams,
              pathname,
              "offset",
              Math.max(currentPage - 1, 1).toString(),
            )
      }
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
      itemLink={(page: number) =>
        urlQueryParams(searchParams, pathname, "offset", page.toString())
      }
      classNamePageActive="bg-primary text-black hover:bg-primary"
      iconNext={
        <ChevronRightIcon
          className={cn(
            currentPage >= totalPages ? "text-neutral-300" : "text-black",
          )}
        />
      }
      nextLink={
        currentPage >= totalPages
          ? undefined
          : urlQueryParams(
              searchParams,
              pathname,
              "offset",
              Math.max(currentPage + 1, 1).toString(),
            )
      }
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
