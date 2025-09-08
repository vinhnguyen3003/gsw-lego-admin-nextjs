import { format } from "date-fns";

import { Column } from "@/components/common/ui/TableCustom/DataTable";
import { Badge } from "@/components/ui/Badge";
import { FORMAT_SLASH_HH_MM_DD_MM_YYYY } from "@/constants/date";
import { OrderItemResponse } from "@/types/orders/orders.response";
import { cn } from "@/utils";

import { CustomerDropdown } from "../components/OrdersTable/components/CustomerDropdown";
import { ItemFieldDropdown } from "../components/OrdersTable/components/ItemFieldDropDown";
import ViewDetailButton from "../components/OrdersTable/components/ViewDetailButton";
import { getStatusClassName } from "../helpers";

export const orderTableColumns: Column[] = [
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
  {
    title: "Order Status",
    value: "status",
    render: (_, row: OrderItemResponse) => (
      <Badge
        className={cn(getStatusClassName(row.status), "rounded-sm capitalize")}
      >
        {row.status}
      </Badge>
    ),
  },
  {
    title: "Payment Status",
    value: "financialStatus",
    render: (_, row: OrderItemResponse) => (
      <Badge
        className={cn(
          getStatusClassName(row.financialStatus),
          "rounded-sm capitalize",
        )}
      >
        {row.financialStatus}
      </Badge>
    ),
  },
  {
    title: "Fulfillment Status",
    value: "fulfillmentStatus",
    render: (_, row: OrderItemResponse) => (
      <Badge
        className={cn(
          getStatusClassName(row.fulfillmentStatus),
          "rounded-sm capitalize",
        )}
      >
        {row.fulfillmentStatus}
      </Badge>
    ),
  },
  {
    title: "items",
    value: "items",
    render: (_, row: OrderItemResponse) => <ItemFieldDropdown data={row} />,
  },
  {
    title: "Delivery Status",
    value: "deliveryStatus",

    render: (_, row: OrderItemResponse) => (
      <Badge
        className={cn(
          getStatusClassName(row.deliveryStatus),
          "rounded-sm capitalize",
        )}
      >
        {row.deliveryStatus}
      </Badge>
    ),
  },
  // {
  //   title: "deliveryMethod",
  //   value: "deliveryMethod",
  // },
  // {
  //   title: "Return Status",
  //   value: "returnStatus",
  // },
  {
    title: "Actions",
    value: "actions",
    render: (_, row: OrderItemResponse) => <ViewDetailButton data={row} />,
  },
];
