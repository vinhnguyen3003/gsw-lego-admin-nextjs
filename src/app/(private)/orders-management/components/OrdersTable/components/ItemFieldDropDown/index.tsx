"use client";

import { ChevronDown } from "lucide-react";
import Image from "next/image";

import { getStatusClassName } from "@/app/(private)/orders-management/helpers";
import { Button } from "@/components/ui/Button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/DropdownMenu";
import { FALL_BACK_ORDER_IMAGE } from "@/constants/common";
import { OrderItemResponse } from "@/types/orders/orders.response";
import { cn } from "@/utils";
import { originalImageLoader } from "@/utils/image-loader";

interface ItemFieldDropdownProps {
  data: OrderItemResponse;
}

export const ItemFieldDropdown = (props: ItemFieldDropdownProps) => {
  const {
    data: { fulfillmentStatus, items },
  } = props;

  const { quantity, title, image, variant } = items[0];

  const buttonLabel = `${quantity} items`;
  const productImage = image ? image?.url : FALL_BACK_ORDER_IMAGE;
  const variantLabel = Array.isArray(variant?.selectedOptions)
    ? variant?.selectedOptions.map((o) => o.value).join(" / ")
    : "";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="h-7 rounded-sm border-none bg-neutral-100 text-sm font-medium shadow-sm hover:bg-neutral-50"
        >
          {buttonLabel}
          <ChevronDown className="ml-2 h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        sideOffset={12}
        align="end"
        className="bg-neutral-white w-72 space-y-4 rounded-2xl border border-neutral-200 p-3"
      >
        {/* Status badge */}
        <div
          className={cn(
            "mb-2 inline-flex rounded-md px-2.5 py-1 text-xs font-medium capitalize",
            getStatusClassName(fulfillmentStatus),
          )}
        >
          {fulfillmentStatus}
        </div>

        <div className="rounded-xl border border-neutral-100 p-3">
          <div className="flex items-center gap-5">
            <div className="relative h-14 w-14 overflow-hidden">
              <Image
                src={productImage}
                alt={title}
                fill
                className="object-cover"
                loader={originalImageLoader}
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="truncate text-base font-semibold text-neutral-900">
                {title}
              </div>

              <div className="mt-1 inline-flex items-center rounded-md bg-neutral-200 px-2 py-0.5 text-xs font-medium text-neutral-800">
                {variantLabel}
              </div>
            </div>
          </div>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
