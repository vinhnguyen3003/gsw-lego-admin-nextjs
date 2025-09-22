import { format } from "date-fns";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { FORMAT_SLASH_HH_MM_DD_MM_YYYY } from "@/constants/date";
import { OrderItemResponse } from "@/types/orders/orders.response";
import { cn } from "@/utils";

import { getStatusClassName } from "../../../helpers";

interface OrderDetailHeaderProps {
  data: OrderItemResponse | null;
}

export const OrderDetailHeader = (props: OrderDetailHeaderProps) => {
  if (!props.data) {
    return <Skeleton className="bg-neutral-white h-20 w-full rounded-2xl" />;
  }

  const {
    data: { name, financialStatus, fulfillmentStatus, status, createdAt },
  } = props;

  const formattedCreatedAt = format(createdAt, FORMAT_SLASH_HH_MM_DD_MM_YYYY);

  return (
    <Card className="bg-neutral-white inline-flex w-full flex-col items-start justify-center gap-4 rounded-2xl border border-neutral-200 px-6 py-4 shadow">
      <div className="text-xl leading-7 font-semibold">Order ID : {name}</div>
      <div className="inline-flex items-center justify-start gap-2">
        <Badge
          className={cn(getStatusClassName(status), "rounded-sm capitalize")}
        >
          {status}
        </Badge>
        <Badge
          className={cn(
            getStatusClassName(financialStatus),
            "rounded-sm capitalize",
          )}
        >
          {financialStatus}
        </Badge>
        <Badge
          className={cn(
            getStatusClassName(fulfillmentStatus),
            "rounded-sm capitalize",
          )}
        >
          {fulfillmentStatus}
        </Badge>
      </div>
      <div className="justify-center text-sm leading-tight font-normal text-neutral-500">
        Order placed on {formattedCreatedAt}
      </div>
    </Card>
  );
};
