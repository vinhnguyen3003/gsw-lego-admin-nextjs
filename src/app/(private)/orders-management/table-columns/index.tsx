import { format } from "date-fns";

import { Column } from "@/components/common/ui/TableCustom/DataTable";
import { Badge } from "@/components/ui/Badge";
import { FORMAT_SLASH_HH_MM_DD_MM_YYYY } from "@/constants/date";
import { OrderItemResponse } from "@/types/orders/orders.response";
import { OrderStatus } from "@/types/orders/orders.type";
import { cn } from "@/utils";

import { CustomerDropdown } from "../components/OrdersTable/components/CustomerDropdown";
import { ItemFieldDropdown } from "../components/OrdersTable/components/ItemFieldDropDown";
import ViewDetailButton from "../components/OrdersTable/components/ViewDetailButton";
import { getStatusClassName } from "../helpers";

export const orderTableColumns: Column[] = [
  {
    title: "Order ID",
    value: "name",
    cellClassName: "p-2",
    render: (_, row: OrderItemResponse) => {
      if (
        row.status === OrderStatus.FAILED ||
        row.status === OrderStatus.SHOPIFY_PROCESSING
      ) {
        return <>--</>;
      }

      return <span>{row.name}</span>;
    },
  },
  {
    title: "Date",
    value: "createdAt",
    cellClassName: "p-2",
    render: (_, row: OrderItemResponse) => {
      return (
        <span>
          {format(new Date(row.createdAt), FORMAT_SLASH_HH_MM_DD_MM_YYYY)}
        </span>
      );
    },
  },
  {
    title: "Customer",
    value: "customer",
    cellClassName: "p-2",
    render: (_, row: OrderItemResponse) => {
      return <CustomerDropdown data={row} />;
    },
  },
  {
    title: "Total",
    value: "total",
    cellClassName: "p-2",
    render: (_, row: OrderItemResponse) => {
      if (
        row.status === OrderStatus.FAILED ||
        row.status === OrderStatus.SHOPIFY_PROCESSING
      ) {
        return <>--</>;
      }

      return (
        <span>
          {row.totalPrice.amount} {row.totalPrice.currencyCode}
        </span>
      );
    },
  },
  {
    title: "Order Status",
    value: "status",
    cellClassName: "p-2",
    render: (_, row: OrderItemResponse) => {
      const isShopifyProcessing = row.status === OrderStatus.SHOPIFY_PROCESSING;

      if (
        row.status === OrderStatus.SHOPIFY_PROCESSING
          ? OrderStatus.SHOPIFY_PROCESSING
          : OrderStatus.FAILED
      ) {
        return (
          <Badge
            className={cn(
              getStatusClassName(row.status),
              "rounded-sm capitalize",
            )}
          >
            {isShopifyProcessing ? "Processing" : "Failed"}
          </Badge>
        );
      }

      return (
        <Badge
          className={cn(
            getStatusClassName(row.status),
            "rounded-sm capitalize",
          )}
        >
          {row.status}
        </Badge>
      );
    },
  },
  {
    title: "Payment Status",
    value: "financialStatus",
    cellClassName: "p-2",
    render: (_, row: OrderItemResponse) => {
      if (
        row.status === OrderStatus.FAILED ||
        row.status === OrderStatus.SHOPIFY_PROCESSING
      ) {
        return <>--</>;
      }

      return (
        <Badge
          className={cn(
            getStatusClassName(row.financialStatus),
            "rounded-sm capitalize",
          )}
        >
          {row.financialStatus}
        </Badge>
      );
    },
  },
  {
    title: "Fulfillment Status",
    value: "fulfillmentStatus",
    cellClassName: "p-2",
    render: (_, row: OrderItemResponse) => {
      if (
        row.status === OrderStatus.FAILED ||
        row.status === OrderStatus.SHOPIFY_PROCESSING
      ) {
        return <>--</>;
      }

      return (
        <Badge
          className={cn(
            getStatusClassName(row.fulfillmentStatus),
            "rounded-sm capitalize",
          )}
        >
          {row.fulfillmentStatus}
        </Badge>
      );
    },
  },
  {
    title: "items",
    value: "items",
    cellClassName: "p-2",
    render: (_, row: OrderItemResponse) => {
      if (
        row.status === OrderStatus.FAILED ||
        row.status === OrderStatus.SHOPIFY_PROCESSING
      ) {
        return <>--</>;
      }

      return <ItemFieldDropdown data={row} />;
    },
  },
  {
    title: "Delivery Status",
    value: "deliveryStatus",
    cellClassName: "p-2",
    render: (_, row: OrderItemResponse) => {
      if (
        row.status === OrderStatus.FAILED ||
        row.status === OrderStatus.SHOPIFY_PROCESSING
      ) {
        return <>--</>;
      }

      return (
        <Badge
          className={cn(
            getStatusClassName(row.deliveryStatus),
            "rounded-sm capitalize",
          )}
        >
          {row.deliveryStatus}
        </Badge>
      );
    },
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
    cellClassName: "p-2",
    render: (_, row: OrderItemResponse) => {
      if (
        row.status === OrderStatus.FAILED ||
        row.status === OrderStatus.SHOPIFY_PROCESSING
      ) {
        return <>--</>;
      }

      return <ViewDetailButton data={row} />;
    },
  },
];
