import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

import { cn } from "@/utils";

import { PaginationCustom, PaginationCustomProps } from ".";

interface Props extends Pick<PaginationCustomProps, "currentPage"> {
  total: number;
  limit: number;
}

export const PobBrickPagination = (props: Props) => {
  const { total, limit, currentPage } = props;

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
      classNamePageActive="bg-primary text-black"
      iconNext={
        <ChevronRightIcon
          className={cn(
            currentPage >= totalPages ? "text-neutral-300" : "text-black",
          )}
        />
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
