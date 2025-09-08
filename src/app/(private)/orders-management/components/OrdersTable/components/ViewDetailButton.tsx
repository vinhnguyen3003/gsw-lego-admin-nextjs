import { Eye } from "lucide-react";
import Link from "next/link";
import React from "react";

import { OrderItemResponse } from "@/types/orders/orders.response";

interface ViewDetailButtonProps {
  data?: OrderItemResponse;
}

const ViewDetailButton = ({ data }: ViewDetailButtonProps) => {
  return (
    <Link
      href={`/orders-management/${data?._id}`}
      className="flex justify-center hover:opacity-85"
    >
      <Eye />
    </Link>
  );
};

export default ViewDetailButton;
