"use client";

import React from "react";

import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { RowsPageAndPagination } from "@/components/common/ui/RowsPageAndPagination";

import { useGetAllItems } from "../hooks/useGetAllItems";
import ProductCard from "../ProductThumbnail/ProductCard";

const ItemList = () => {
  const { items } = useGetAllItems();

  return (
    <FlexLayout className="bg-neutral-white" direction="column">
      <div className="grid grid-cols-1 gap-5 gap-y-12 rounded-xl px-4 py-6 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
        {items.map((Card) => (
          <ProductCard
            key={Card._id}
            id={Card._id}
            title={Card.metadata.i18n.en}
            imageUrl={`/images/build-your-figs${Card.image.thumbnail}`}
            imageAlt={Card.name}
            classNameImageWrapper="relative h-16 w-16 overflow-hidden sm:h-34 sm:w-full"
            classNameImage="object-contain"
          />
        ))}
      </div>

      <RowsPageAndPagination />
    </FlexLayout>
  );
};

export default ItemList;
