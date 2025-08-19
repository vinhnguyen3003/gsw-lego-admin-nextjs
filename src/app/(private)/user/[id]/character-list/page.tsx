"use client";
import React from "react";

import { Column } from "@/components/common/ui/TableCustom/DataTable";

import CharacterListTable from "./components/CharacterListTable";

const data = [
  {
    name: "Dogbiker",
    image: "",
    action: "Action",
    createdAt: "16:00 26/08/2025",
  },
  {
    name: "Dogbiker1",
    image: "",
    action: "Action",
    createdAt: "16:00 26/08/2025",
  },
  {
    name: "Dogbiker2",
    image: "",
    action: "Action",
    createdAt: "16:00 26/08/2025",
  },
  {
    name: "Dogbiker3",
    image: "",
    action: "Action",
    createdAt: "16:00 26/08/2025",
  },
  {
    name: "Dogbiker4",
    image: "",
    action: "Action",
    createdAt: "16:00 26/08/2025",
  },
  {
    name: "Dogbiker5",
    image: "",
    action: "Action",
    createdAt: "16:00 26/08/2025",
  },
  {
    name: "Dogbiker6",
    image: "",
    action: "Action",
    createdAt: "16:00 26/08/2025",
  },
];
const CharacterList = () => {
  const column: Column[] = [
    { title: "Character name", value: "name" },
    { title: "Image", value: "image" },
    {
      title: "Action",
      value: "_id",
      render: (value: string | number) => (
        <p
          className="text-base font-semibold underline"
          onClick={() => console.log(value)}
        >
          View profile
        </p>
      ),
    },
    { title: "Created time", value: "createdAt" },
  ];

  return <CharacterListTable data={data} columns={column} />;
};

export default CharacterList;
