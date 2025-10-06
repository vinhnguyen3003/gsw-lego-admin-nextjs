export const SORT_BY = {
  ORDER_NUMBER: "order_number",
  DATE: "date",
  ITEMS: "items",
  DESTINATION: "destination",
  CUSTOMER_NAME: "customer_name",
  PAYMENT_STATUS: "payment_status",
  FULFILLMENT_STATUS: "fulfillment_status",
  TOTAL: "total",
} as const;

export const sortByOptions = [
  { label: "Order Number", value: SORT_BY.ORDER_NUMBER },
  { label: "Date", value: SORT_BY.DATE },
  { label: "Items", value: SORT_BY.ITEMS },
  { label: "Destination", value: SORT_BY.DESTINATION },
  { label: "Customer Name", value: SORT_BY.CUSTOMER_NAME },
  { label: "Payment Status", value: SORT_BY.PAYMENT_STATUS },
  { label: "Fulfillment Status", value: SORT_BY.FULFILLMENT_STATUS },
  { label: "Total", value: SORT_BY.TOTAL },
] as const;
