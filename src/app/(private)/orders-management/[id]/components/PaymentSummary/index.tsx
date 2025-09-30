import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { OrderItemResponse } from "@/types/orders/orders.response";
import { cn } from "@/utils";
import { formatMoney } from "@/utils/string";

import { getStatusClassName } from "../../../helpers";

interface PaymentSummaryProps {
  data: OrderItemResponse | null;
}

export const PaymentSummary = (props: PaymentSummaryProps) => {
  if (!props.data)
    return <Skeleton className="bg-neutral-white h-40 w-full rounded-2xl" />;

  const {
    data: { financialStatus, totalPrice, items },
  } = props;

  // This still mock data, need to update when API is ready
  // const paymentSummaryFields = [
  //   { label: "Subtotal", value: 10, description: `${items[0].quantity} Item` },
  //   { label: "Shipping", value: 5, description: "Standard Shipping" },
  //   { label: "Taxes", value: 3, description: "VAT 10%" },
  // ];

  const formattedTotalPrice = formatMoney(
    Number(totalPrice.amount),
    totalPrice.currencyCode,
  );

  return (
    <Card className="bg-neutral-white inline-flex w-full flex-col items-start justify-center gap-4 rounded-2xl border border-neutral-200 p-6 shadow">
      <Badge
        className={cn(
          getStatusClassName(financialStatus),
          "rounded-sm capitalize",
        )}
      >
        {financialStatus}
      </Badge>
      <Card className="w-full rounded-md border-neutral-100 shadow-none">
        <CardContent className="space-y-4">
          {/* {paymentSummaryFields.map((field) => (
            <div
              key={field.label}
              className="flex w-full items-center justify-center text-sm"
            >
              <span className="flex-1">{field.label}</span>
              <span className="flex-1 text-center">{field.description}</span>
              <span className="flex-1 text-end">
                {formatMoney(field.value)}
              </span>
            </div>
          ))} */}
          <div className="flex items-center justify-between text-sm font-semibold">
            <span>Total</span>
            <span>{formattedTotalPrice}</span>
          </div>
          {/* <hr className="border-neutral-100" />

          <div className="flex items-center justify-between text-sm font-medium">
            <span>Paid</span>
            <span>{formatMoney(40)}</span>
          </div> */}
        </CardContent>
      </Card>
    </Card>
  );
};
