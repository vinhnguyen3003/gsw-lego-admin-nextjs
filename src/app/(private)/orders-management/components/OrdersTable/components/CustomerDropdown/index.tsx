"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/Button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/DropdownMenu";
import { OrderItemResponse } from "@/types/orders/orders.response";

interface CustomerDropdownProps {
  data: OrderItemResponse;
}

export const CustomerDropdown = (props: CustomerDropdownProps) => {
  const {
    data: { shippingAddress, email },
  } = props;

  const { address1, city, countryCode, firstName, lastName, phone } =
    shippingAddress || {};

  const customerName = `${firstName} ${lastName}`;

  if (shippingAddress === null) return <></>;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="h-7 rounded-sm border-none bg-neutral-100 text-sm font-medium shadow-sm hover:bg-neutral-50"
        >
          {customerName}
          <ChevronDown className="ml-2 h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        sideOffset={12}
        align="start"
        className="bg-neutral-white w-fit space-y-4 rounded-2xl border border-neutral-200 p-3 shadow-[0_6px_20px_rgba(0,0,0,0.12)]"
      >
        <DropdownMenuLabel className="flex items-center justify-start p-0">
          <p className="text-base">{customerName}</p>
        </DropdownMenuLabel>

        <div className="flex items-center justify-start gap-2 text-sm">
          {address1 && <span>{address1}, </span>}
          {city && <span> {city}, </span>}
          {countryCode && <span> {countryCode}</span>}
        </div>

        <Link
          className="text-info-700 flex items-center justify-start"
          href={`tel:${phone}`}
        >
          {phone}
        </Link>

        <Link
          className="text-info-700 flex items-center justify-start"
          href={`mailto:${email}`}
        >
          {email}
        </Link>

        {/* <ButtonCustom variant="outline" className="w-full bg-transparent">
          View Customer
        </ButtonCustom> */}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
