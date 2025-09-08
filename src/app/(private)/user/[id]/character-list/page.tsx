"use client";
import { format } from "date-fns";
import React from "react";

import { RowsPageAndPagination } from "@/components/common/ui/RowsPageAndPagination";
import { Column } from "@/components/common/ui/TableCustom/DataTable";
import { PodBrickTable } from "@/components/common/ui/TableCustom/PodBrickTable";
import { FORMAT_SLASH_HH_MM_DD_MM_YYYY } from "@/constants/date";
import { useGetAllCategory } from "@/hooks/category/useGetAllCategory";
import { CharacterType } from "@/types/user/user.type";

import { RenderFullCharacterScreen } from "./components/RenderFullCharacterScreen";
import { RenderImageCharacter } from "./components/RenderImageCharacter";
import { useGetCharactersByUserId } from "./hooks";

const CharacterList = () => {
  const { characterItem } = useGetCharactersByUserId();

  const { categoryList } = useGetAllCategory();

  const tableData = characterItem.rows.map((item) => ({
    name: item.name,
    createdAt: format(new Date(item.createdAt), FORMAT_SLASH_HH_MM_DD_MM_YYYY),
    items: item.items,
  }));

  const columns: Column[] = [
    { title: "Character name", value: "name" },
    {
      title: "Image",
      value: "",
      render: (_, row: CharacterType) => (
        <RenderImageCharacter characterItem={row} categoryList={categoryList} />
      ),
    },
    {
      title: "Action",
      value: "image",
      render: (_, row: CharacterType) => (
        <RenderFullCharacterScreen
          characterItem={row}
          categoryList={categoryList}
        />
      ),
    },
    { title: "Created time", value: "createdAt" },
  ];

  return (
    <PodBrickTable
      headerCustom={<RowsPageAndPagination total={characterItem.total} />}
      columns={columns}
      data={tableData}
      footerCustom={<RowsPageAndPagination total={characterItem.total} />}
    />
  );
};

export default CharacterList;
