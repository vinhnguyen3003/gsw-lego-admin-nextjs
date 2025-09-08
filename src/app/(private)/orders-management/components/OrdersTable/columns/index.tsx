import { format } from "date-fns";

import { Column } from "@/components/common/ui/TableCustom/DataTable";
import { FORMAT_SLASH_HH_MM_DD_MM_YYYY } from "@/constants/date";
import { OrderItemResponse } from "@/types/orders/orders.response";
import { cn } from "@/utils";

import { getStatusClassName } from "../../../helpers";
import { CustomerDropdown } from "../components/CustomerDropdown";
import { ItemFieldDropdown } from "../components/ItemFieldDropdown";

export const ORDER_HEADERS: Column[] = [
  { title: "Order ID", value: "name" },
  {
    title: "Date",
    value: "createdAt",
    render: (_, row: OrderItemResponse) => (
      <span>
        {format(new Date(row.createdAt), FORMAT_SLASH_HH_MM_DD_MM_YYYY)}
      </span>
    ),
  },
  {
    title: "Customer",
    value: "customer",
    render: (_, row: OrderItemResponse) => <CustomerDropdown data={row} />,
  },
  {
    title: "Total",
    value: "total",
    render: (_, row: OrderItemResponse) => (
      <span>
        {row.totalPrice.amount} {row.totalPrice.currencyCode}
      </span>
    ),
  },
  // {
  //   title: "Order Status",
  //   value: "orderStatus",
  // },
  {
    title: "Payment Status",
    value: "financialStatus",
    render: (_, row: OrderItemResponse) => (
      <span
        className={cn(
          getStatusClassName(row.financialStatus),
          "rounded p-2 capitalize",
        )}
      >
        {row.financialStatus}
      </span>
    ),
  },
  {
    title: "Fulfillment Status",
    value: "fulfillmentStatus",
    render: (_, row: OrderItemResponse) => (
      <span
        className={cn(
          getStatusClassName(row.fulfillmentStatus),
          "rounded p-2 capitalize",
        )}
      >
        {row.fulfillmentStatus}
      </span>
    ),
  },
  {
    title: "items",
    value: "items",
    render: (_, row: OrderItemResponse) => <ItemFieldDropdown data={row} />,
  },
  // {
  //   title: "deliveryStatus",
  //   value: "deliveryStatus",
  // },
  // {
  //   title: "deliveryMethod",
  //   value: "deliveryMethod",
  // },
  // {
  //   title: "Return Status",
  //   value: "returnStatus",
  // },
];
