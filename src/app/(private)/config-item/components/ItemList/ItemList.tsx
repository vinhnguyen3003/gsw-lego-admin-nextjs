import React, { JSX } from "react";

import ItemCard from "../ItemCard/ItemCard";

const items: JSX.Element[] = [];
for (let index = 0; index < 10; index++) {
  items.push(<ItemCard key={index} />);
}

const ItemList = () => {
  return (
    <div className="bg-neutral-white grid grid-cols-5 gap-5 gap-y-12 rounded-xl px-4 py-6">
      {items.map((Card, index) => (
        <div key={index}>{Card}</div>
      ))}
    </div>
  );
};

export default ItemList;
