"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { cn } from "@/utils";

import { getPages } from "./handleGetPages";

interface Props {
  total: number;
  limit: number;
  currentPage: number;
}

export const PaginationCustom = (props: Props) => {
  const { total, limit, currentPage } = props;

  const totalPages = Math.ceil(total / limit);

  const pages = getPages(totalPages, currentPage);

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href={`?page=${Math.max(currentPage - 1, 1)}`}
            className={cn(
              "aspect-square rounded-full",
              "h-8 w-8",
              "solid border-[1px]",
              currentPage <= 1
                ? "cursor-not-allowed border-neutral-300"
                : "border-black",
            )}
          >
            <ChevronLeftIcon
              className={cn(
                currentPage <= 1
                  ? "cursor-not-allowed text-neutral-300"
                  : "text-black",
              )}
            />
          </PaginationPrevious>
        </PaginationItem>

        {pages.map((page, index) =>
          page === "ellipsis" ? (
            <PaginationItem key={`ellipsis-${index}`}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : (
            <PaginationItem key={page}>
              <PaginationLink
                href={`?page=${page}`}
                isActive={page === currentPage}
                className={cn(
                  "aspect-square rounded-full",
                  "h-8 w-8",
                  "border-transparent",
                  page === currentPage ? "bg-primary" : "text-neutral-500",
                )}
              >
                {page}
              </PaginationLink>
            </PaginationItem>
          ),
        )}

        <PaginationItem>
          <PaginationNext
            href={`?page=${Math.max(currentPage + 1, 1)}`}
            className={cn(
              "aspect-square rounded-full",
              "h-8 w-8",
              "solid border-[1px]",
              currentPage >= totalPages
                ? "cursor-not-allowed border-neutral-300"
                : "border-black",
            )}
          >
            <ChevronRightIcon />
          </PaginationNext>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};
