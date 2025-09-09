"use client";
import { format } from "date-fns";
import React from "react";

import { RenderNoData } from "@/components/common/ui/RenderNoData";
import { RowsPageAndPagination } from "@/components/common/ui/RowsPageAndPagination";
import { SkeletonCustom } from "@/components/common/ui/SkeletonCustom";
import { PodBrickTable } from "@/components/common/ui/TableCustom/PodBrickTable";
import { FORMAT_SLASH_HH_MM_DD_MM_YYYY } from "@/constants/date";
import { useGetAllCategory } from "@/hooks/category/useGetAllCategory";

import { useGetCharactersByUserId } from "./hooks";
import { characterTableColumns } from "./table-columns";

const CharacterList = () => {
  const { characterItem, isLoading } = useGetCharactersByUserId();

  const { categoryList } = useGetAllCategory();

  const tableData = characterItem.rows.map((item) => ({
    name: item.name,
    createdAt: format(new Date(item.createdAt), FORMAT_SLASH_HH_MM_DD_MM_YYYY),
    items: item.items,
  }));

  if (isLoading) return <SkeletonCustom />;

  if (characterItem.rows.length === 0) {
    return <RenderNoData content="Account has no characters" />;
  }

  return (
    <PodBrickTable
      headerCustom={<RowsPageAndPagination total={characterItem.total} />}
      columns={characterTableColumns(categoryList)}
      data={tableData}
      footerCustom={<RowsPageAndPagination total={characterItem.total} />}
    />
  );
};

export default CharacterList;
