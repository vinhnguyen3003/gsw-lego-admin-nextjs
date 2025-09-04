"use client";

import React, { useEffect, useState } from "react";
import { toast } from "sonner";

import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { RowsPageAndPagination } from "@/components/common/ui/RowsPageAndPagination";
import { getAllItems } from "@/services/user/userHandlers";
import { ResponseItemType } from "@/types/user/user.type";

import ProductCard from "../ProductThumbnail/ProductCard";

const PRODUCT_THUMBNAIL_DATA = () => {
  return Array.from({ length: 10 }, (el) => ({
    title: `Axe${el}`,
    imageUrl: "/assets/images/item_mock.png",
    imageAlt: `alt${el}`,
  }));
};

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

  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const response = await getAllItems();

  //       if (!response.success) {
  //         toast.error("Faile to load items!");
  //         return;
  //       }

  //       setItems(response.data);
  //     } catch (error) {}
  //   };
  // }, [third]);

  return (
    <FlexLayout className="bg-neutral-white" direction="column">
      <div className="grid grid-cols-1 gap-5 gap-y-12 rounded-xl px-4 py-6 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
        {PRODUCT_THUMBNAIL_DATA().map((Card, index) => (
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
