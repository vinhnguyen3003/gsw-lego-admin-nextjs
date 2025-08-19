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
  nextLink?: string;
  backLink?: string;
  // eslint-disable-next-line no-unused-vars
  itemLink: (page: number) => string;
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
    backLink,
    nextLink,
    itemLink,
  } = props;

  const pages = getPages(totalPages, currentPage);

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href={backLink} className={classNameIconPrevious}>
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
                href={itemLink(page)}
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
          <PaginationNext href={nextLink} className={classNameIconNext}>
            {iconNext}
          </PaginationNext>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};
