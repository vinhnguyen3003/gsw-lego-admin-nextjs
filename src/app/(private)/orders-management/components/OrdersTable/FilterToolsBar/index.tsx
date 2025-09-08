"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React from "react";

import { DateRangePicker } from "@/components/common/ui/DateRangePicker";

import { filterTools } from "./constants";
import { FilterSearchButton } from "./FilterSearchButton";
import { FilterSortButton } from "./FilterSortButton";
import { FilterToolItem } from "./FilterToolItem";

const SORT_BY_QUERY_PARAM = "sortBy";

export const FilterToolsBar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const sortByValue = searchParams.get(SORT_BY_QUERY_PARAM) || "";

  const getSelected = (key: string): string[] => {
    const raw = searchParams.get(key) || "";
    return raw ? raw.split(",").filter(Boolean) : [];
  };

  const handleChangeFilterStatus = (key: string) => (selectedIds: string[]) => {
    const params = new URLSearchParams(searchParams.toString());

    if (selectedIds.length) params.set(key, selectedIds.join(","));
    else params.delete(key);

    // Optional: reset pagination when filters change
    // params.delete("offset");

    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  };

  const handleChangeSortBy = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    params.set(SORT_BY_QUERY_PARAM, value);

    if (!value) {
      params.delete(SORT_BY_QUERY_PARAM);
    }

    const qs = params.toString();

    router.push(qs ? `${pathname}?${qs}` : pathname);
  };

  return (
    <div className="bg-neutral-white flex flex-wrap items-center gap-2 p-4">
      {filterTools.map((group) => (
        <FilterToolItem
          key={group.params}
          label={group.label}
          items={group.items}
          value={getSelected(group.params)}
          onChange={handleChangeFilterStatus(group.params)}
          triggerClassName="justify-between"
        />
      ))}
      <div className="flex flex-1 items-center justify-end gap-2">
        <FilterSearchButton />
        <DateRangePicker gap="gap-2" width="w-[408px]" />
        <FilterSortButton value={sortByValue} onChange={handleChangeSortBy} />
      </div>
    </div>
  );
};
