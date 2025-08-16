import { Trash2 } from "lucide-react";
import React, { useState } from "react";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

import EditNote from "./EditNoteIcon";

const ItemCard = () => {
  const [selected, setSelected] = useState(false);
  const handleSetSelected = () => {
    setSelected(!selected);
  };
  return (
    <Card
      onClick={handleSetSelected}
      className={`relative cursor-pointer border-0 bg-neutral-100 p-4 ${selected && "border-info-500 bg-info-100 border-[1px]"}`}
    >
      {selected && (
        <div className="absolute top-4 right-4 z-10 flex gap-3 p-2">
          <Button className="bg-primary-500 h-8 w-8 cursor-pointer rounded-full">
            <EditNote />
          </Button>
          <Button className="bg-danger-500 h-8 w-8 cursor-pointer rounded-full">
            <Trash2 color="white" />
          </Button>
        </div>
      )}
      <div className="flex flex-col gap-4">
        <div className="bg-neutral-white h-[200px] rounded-xl">ảnh item</div>
        <p>Axe</p>
      </div>
    </Card>
  );
};

export default ItemCard;
