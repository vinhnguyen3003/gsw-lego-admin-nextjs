import React, { JSX } from "react";

import ProductThumbnail from "../ProductThumbnail/ProductThumbnail";

const PRODUCT_THUMBNAIL_DATA = [
  {
    title: "Axe",
  },
  {
    title: "Axe1",
  },
  {
    title: "Axe2",
  },
  {
    title: "Axe3",
  },
  {
    title: "Axe4",
  },
];

const ItemList = () => {
  return (
    <div className="bg-neutral-white grid grid-cols-5 gap-5 gap-y-12 rounded-xl px-4 py-6">
      {PRODUCT_THUMBNAIL_DATA.map((Card, index) => (
        <ProductThumbnail key={index} title={Card.title} />
      ))}
    </div>
  );
};

export default ItemList;
