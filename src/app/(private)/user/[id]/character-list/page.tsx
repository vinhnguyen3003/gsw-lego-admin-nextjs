"use client";
import { format } from "date-fns";
import React, { useState } from "react";

import { AdaptiveImage } from "@/components/common/ui/ImageCustom/AdaptiveImage";
import { FullScreenImage } from "@/components/common/ui/ImageCustom/FullScreenImage";
import { Column } from "@/components/common/ui/TableCustom/DataTable";
import { FORMAT_SLASH_HH_MM_DD_MM_YYYY } from "@/constants/date";

import CharacterListTable from "./CharacterListTable";
import { useGetCharactersByUserId } from "./hooks";

const CharacterList = () => {
  const [isOpenImage, setIsOpenImage] = useState(false);
  const { characterItem } = useGetCharactersByUserId();
  const tableData = characterItem.rows.map((item) => ({
    name: item.name,
    createdAt: format(new Date(item.createdAt), FORMAT_SLASH_HH_MM_DD_MM_YYYY),
    image: "/assets/images/item_mock.png",
  }));

  const column: Column[] = [
    { title: "Character name", value: "name" },
    {
      title: "Image",
      value: "image",
      render: (value: string) => (
        <div className="flex justify-center">
          <AdaptiveImage alt={value} src={value} width={38} height={48} />
        </div>
      ),
    },
    {
      title: "Action",
      value: "image",
      render: (value: string) => (
        <>
          <p
            className="cursor-pointer text-base font-semibold underline"
            onClick={() => setIsOpenImage(true)}
          >
            View image
          </p>
          {isOpenImage && (
            <FullScreenImage
              onClose={() => setIsOpenImage(false)}
              srcImage={value}
              isOpen={isOpenImage}
              altImage={value}
            />
          )}
        </>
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
