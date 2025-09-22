import Link from "next/link";

import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { EMPTY_TEMPLATE_STRING } from "@/constants/common";
import { OrderItemResponse } from "@/types/orders/orders.response";

interface CustomerInfoSidebarProps {
  data: OrderItemResponse | null;
}

export const CustomerInfoSidebar = (props: CustomerInfoSidebarProps) => {
  if (!props.data) {
    return <Skeleton className="bg-neutral-white h-60 w-full rounded-2xl" />;
  }
  const { shippingAddress, email } = props.data;

  return (
    <Card className="bg-neutral-white rounded-2xl border border-neutral-50 py-6 shadow">
      <CardHeader className="flex flex-col gap-4">
        <h3 className="font-medium">Customer</h3>
        <div className="flex w-full flex-col gap-4 text-sm">
          <div className="flex justify-between">
            <span>First Name:</span>
            <span>{shippingAddress?.firstName ?? EMPTY_TEMPLATE_STRING}</span>
          </div>
          <div className="flex justify-between">
            <span>Last Name:</span>
            <span>{shippingAddress?.lastName ?? EMPTY_TEMPLATE_STRING}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="flex flex-col gap-4 text-sm">
          <h3 className="text-base font-medium">Contact Information</h3>
          <div className="flex justify-between">
            <span>Email:</span>
            <Link href={`mailto:${email}`} className="text-info-600">
              {email ?? "-"}
            </Link>
          </div>
          <div className="flex justify-between">
            <span>Phone:</span>
            <Link
              href={`tel:${shippingAddress?.phone}`}
              className="text-info-600"
            >
              {shippingAddress?.phone ?? EMPTY_TEMPLATE_STRING}
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-4 text-sm">
          <h3 className="text-base font-medium">Shipping Address</h3>
          <p>{shippingAddress?.address1 ?? EMPTY_TEMPLATE_STRING}</p>
          <p>{shippingAddress?.city ?? EMPTY_TEMPLATE_STRING}</p>
          <p>{shippingAddress?.countryCode ?? EMPTY_TEMPLATE_STRING}</p>
        </div>
      </CardContent>
    </Card>
  );
};
