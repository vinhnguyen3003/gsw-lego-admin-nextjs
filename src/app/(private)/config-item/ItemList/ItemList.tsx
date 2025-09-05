"use client";

import React, { useEffect, useState } from "react";
import { toast } from "sonner";

import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { RowsPageAndPagination } from "@/components/common/ui/RowsPageAndPagination";
import { STATIC_ASSETS_URL } from "@/constants/common";
import { handleAxiosError } from "@/helpers/axios";
import { getAllItems } from "@/services/items/itemsHandlers";
import { ResponseItemType } from "@/types/items/items.type";

import ProductCard from "../ProductThumbnail/ProductCard";

const defaultValues = {
  _id: "",
  image: {
    thumbnail: "",
    display: "",
  },
  name: "",
  categoryId: "",
  tagIds: [],
  metadata: {
    i18n: {
      en: "",
      vi: "",
    },
  },
};

const ItemList = () => {
  const [items, setItems] = useState<ResponseItemType[]>([defaultValues]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getAllItems();

        if (!response.success) {
          toast.error("Faile to load items!");
          return;
        }
        console.log(response.data);
        setItems(response.data.rows);
      } catch (error) {
        const errorMessage = handleAxiosError(error);
        toast.error(errorMessage);
      }
    };

    fetchData();
  }, [items]);

  return (
    <FlexLayout className="bg-neutral-white" direction="column">
      <div className="grid grid-cols-1 gap-5 gap-y-12 rounded-xl px-4 py-6 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
        {items.map((Card) => (
          <ProductCard
            key={Card._id}
            id={Card._id}
            title={Card.name}
            imageUrl={`${STATIC_ASSETS_URL}${Card.image.display}`}
            imageAlt={Card.name}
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
