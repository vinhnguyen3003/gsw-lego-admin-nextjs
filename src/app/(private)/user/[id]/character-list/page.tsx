"use client";
import { format } from "date-fns";
import React, { useState } from "react";

import { AdaptiveImage } from "@/components/common/ui/ImageCustom/AdaptiveImage";
import { FullScreenImage } from "@/components/common/ui/ImageCustom/FullScreenImage";
import { Column } from "@/components/common/ui/TableCustom/DataTable";
import { FORMAT_SLASH_HH_MM_DD_MM_YYYY } from "@/constants/date";
import { CharacterType } from "@/types/user/user.type";

import CharacterListTable from "./CharacterListTable";
import { RenderFullCharacterScreen } from "./components/RenderFullCharacterScreen";
import { RenderImageCharacter } from "./components/RenderImageCharacter";
import { useGetCharactersByUserId } from "./hooks";
import { useGetAllCategory } from "./hooks/useGetAllCategory";

const CharacterList = () => {
  const { characterItem } = useGetCharactersByUserId();

  const { categoryList } = useGetAllCategory();

  const tableData = characterItem.rows.map((item) => ({
    name: item.name,
    createdAt: format(new Date(item.createdAt), FORMAT_SLASH_HH_MM_DD_MM_YYYY),
    image: "/assets/images/item_mock.png",
    items: item.items,
  }));

  const column: Column[] = [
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
    <CharacterListTable
      data={tableData}
      columns={column}
      total={characterItem.total}
    />
  );
};

export default CharacterList;
