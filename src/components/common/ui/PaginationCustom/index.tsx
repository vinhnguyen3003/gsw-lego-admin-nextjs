"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { ReactNode, useCallback } from "react";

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

export interface PaginationCustomProps {
  totalPages: number;
  currentPage: number;
  iconPrevious?: ReactNode;
  iconNext?: ReactNode;
  classNameIconPrevious?: string;
  classNameIconNext?: string;
  classNamePage?: string;
  classNamePageActive?: string;
}

export const PaginationCustom = (props: PaginationCustomProps) => {
  const {
    totalPages,
    currentPage,
    classNameIconNext,
    classNameIconPrevious,
    classNamePage,
    iconNext,
    iconPrevious,
    classNamePageActive,
  } = props;

  const pathname = usePathname();
  const searchParams = useSearchParams();

  const pages = getPages(totalPages, currentPage);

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
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href={updateQuery(Math.max(currentPage - 1, 1).toString())}
            className={classNameIconPrevious}
          >
            {iconPrevious}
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
                href={updateQuery(page.toString())}
                isActive={page === currentPage}
                className={cn(
                  classNamePage,
                  page === currentPage ? classNamePageActive : "",
                )}
              >
                {page}
              </PaginationLink>
            </PaginationItem>
          ),
        )}

        <PaginationItem>
          <PaginationNext
            href={updateQuery(Math.max(currentPage - 1, 1).toString())}
            className={classNameIconNext}
          >
            {iconNext}
          </PaginationNext>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};
