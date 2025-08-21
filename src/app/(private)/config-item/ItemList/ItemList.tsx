import React from "react";

import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { RowsPageAndPagination } from "@/components/common/ui/RowsPageAndPagination";

import ProductCard from "../ProductThumbnail/ProductCard";

const PRODUCT_THUMBNAIL_DATA = [
  {
    title: "Axe",
    imageUrl: "/assets/images/item_mock.png",
    imageAlt: "item_mock",
  },
  {
    title: "Axe1",
    imageUrl: "/assets/images/item_mock.png",
    imageAlt: "item_mock",
  },
  {
    title: "Axe2",
    imageUrl: "/assets/images/item_mock.png",
    imageAlt: "item_mock",
  },
  {
    title: "Axe3",
    imageUrl: "/assets/images/item_mock.png",
    imageAlt: "item_mock",
  },
  {
    title: "Axe4",
    imageUrl: "/assets/images/item_mock.png",
    imageAlt: "item_mock",
  },
  {
    title: "Axe5",
    imageUrl: "/assets/images/item_mock.png",
    imageAlt: "item_mock",
  },
  {
    title: "Axe6",
    imageUrl: "/assets/images/item_mock.png",
    imageAlt: "item_mock",
  },
  {
    title: "Axe7",
    imageUrl: "/assets/images/item_mock.png",
    imageAlt: "item_mock",
  },
  {
    title: "Axe8",
    imageUrl: "/assets/images/item_mock.png",
    imageAlt: "item_mock",
  },
  {
    title: "Axe9",
    imageUrl: "/assets/images/item_mock.png",
    imageAlt: "item_mock",
  },
];

const ItemList = () => {
  return (
    <FlexLayout className="bg-neutral-white" direction="column">
      <div className="grid grid-cols-1 gap-5 gap-y-12 rounded-xl px-4 py-6 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
        {PRODUCT_THUMBNAIL_DATA.map((Card, index) => (
          <ProductCard
            key={index}
            title={Card.title}
            imageUrl={Card.imageUrl}
            imageAlt={Card.imageAlt}
            widthImage={140}
            heightImage={140}
          />
        ))}
      </div>
      <RowsPageAndPagination />
    </FlexLayout>
  );
};

export default ItemList;
