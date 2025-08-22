"use client";
import React, { useState } from "react";

import { AdaptiveImage } from "@/components/common/ui/ImageCustom/AdaptiveImage";
import { FullScreenImage } from "@/components/common/ui/ImageCustom/FullScreenImage";
import { Column } from "@/components/common/ui/TableCustom/DataTable";

import CharacterListTable from "./CharacterListTable";

interface DataType {
  name: string;
  image: string;
  createdAt: string;
}

const data = [
  {
    name: "Dogbiker",
    image: "/assets/images/character_mock.png",
    createdAt: "16:00 26/08/2025",
  },
  {
    name: "Dogbiker1",
    image: "/assets/images/character_mock.png",
    createdAt: "16:00 26/08/2025",
  },
  {
    name: "Dogbiker2",
    image: "/assets/images/character_mock.png",
    createdAt: "16:00 26/08/2025",
  },
  {
    name: "Dogbiker3",
    image: "/assets/images/character_mock.png",
    createdAt: "16:00 26/08/2025",
  },
  {
    name: "Dogbiker4",
    image: "/assets/images/character_mock.png",
    createdAt: "16:00 26/08/2025",
  },
  {
    name: "Dogbiker5",
    image: "/assets/images/character_mock.png",
    createdAt: "16:00 26/08/2025",
  },
  {
    name: "Dogbiker6",
    image: "/assets/images/character_mock.png",
    createdAt: "16:00 26/08/2025",
  },
];
const CharacterList = () => {
  const [isOpenImage, setIsOpenImage] = useState(false);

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

  return <CharacterListTable data={data} columns={column} />;
};

export default CharacterList;
