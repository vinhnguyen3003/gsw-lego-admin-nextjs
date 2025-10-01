import { X } from "lucide-react";
import Image from "next/image";

import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { FALL_BACK_ORDER_IMAGE } from "@/constants/common";
import { OrderItemResponse } from "@/types/orders/orders.response";
import { cn } from "@/utils";
import { originalImageLoader } from "@/utils/image-loader";
import { formatMoney } from "@/utils/string";

import { getStatusClassName } from "../../../helpers";

interface FulfillmentCardProps {
  data: OrderItemResponse | null;
}

export const FulfillmentCard = (props: FulfillmentCardProps) => {
  if (!props.data)
    return <Skeleton className="bg-neutral-white h-40 w-full rounded-2xl" />;

  const {
    data: { fulfillmentStatus, items, totalPrice },
  } = props;

  const { quantity, title, image, variant, originalUnitPriceSet } =
    items[0] || {};

  const productImage = image ? image?.url : FALL_BACK_ORDER_IMAGE;

  const variantLabel = Array.isArray(variant?.selectedOptions)
    ? variant?.selectedOptions.map((o) => o.value).join(" / ")
    : "";

  const formattedPrice = formatMoney(
    Number(originalUnitPriceSet.shopMoney.amount),
    totalPrice.currencyCode,
  );

  return (
    <Card className="bg-neutral-white w-full overflow-hidden rounded-2xl border-neutral-100">
      <CardContent className="flex flex-col items-start gap-4">
        <Badge
          className={cn(
            getStatusClassName(fulfillmentStatus),
            "rounded-sm capitalize",
          )}
        >
          {fulfillmentStatus}
        </Badge>

        <div className="flex w-full items-start gap-4">
          <Card className="flex-1 rounded-lg border border-solid border-neutral-100">
            <CardContent className="flex items-center justify-between p-4">
              <div className="inline-flex items-center gap-4">
                <div className="relative h-20 w-20 rounded">
                  <Image
                    src={productImage}
                    alt={title}
                    fill
                    className="object-cover"
                    loader={originalImageLoader}
                  />
                </div>

                <div className="inline-flex h-14 flex-col items-start gap-2">
                  {/* <div className="font-medium">{title}</div> */}
                  <div className="font-medium">Product details</div>

                  <Badge className="text-12-medium text-neutral-black inline-flex items-center justify-center gap-2 rounded bg-neutral-100 px-2 py-1 font-medium">
                    {variantLabel}
                  </Badge>
                </div>
              </div>

              <div className="inline-flex items-center gap-2">
                <div className="font-medium">{formattedPrice}</div>

                <X className="h-4 w-4" />

                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-100">
                  {quantity}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* <div className="flex w-full items-start justify-end gap-2">
          <ButtonCustom
            variant="outline"
            className="hover:text-neutral-white w-fit text-red-500 hover:bg-red-500"
          >
            Fulfill Item
          </ButtonCustom>

          <ButtonCustom className="bg-neutral-black text-neutral-white hover:bg-neutral-black w-fit">
            Request fulfillment
          </ButtonCustom>
        </div> */}
      </CardContent>
    </Card>
  );
};
