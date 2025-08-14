"use client";

import { ReactNode } from "react";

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

  const pages = getPages(totalPages, currentPage);

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href={`?page=${Math.max(currentPage - 1, 1)}`}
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
                href={`?page=${page}`}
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
            href={`?page=${Math.max(currentPage + 1, 1)}`}
            className={classNameIconNext}
          >
            {iconNext}
          </PaginationNext>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};
