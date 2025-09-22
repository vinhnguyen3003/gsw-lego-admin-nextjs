import {
  DeliveryStatus,
  FinancialStatus,
  FulfillmentStatus,
} from "@/types/orders/orders.type";

export const filterTools = [
  // {
  //   label: "Order",
  //   params: "order",
  //   items: [
  //     { id: OrderStatus.SUBMITTED, label: "Submitted" },
  //     { id: OrderStatus.ORDER_CREATED, label: "Order created" },
  //     { id: OrderStatus.SHOPIFY_PROCESSING, label: "Shopify processing" },
  //     { id: OrderStatus.FAILED, label: "Failed" },
  //   ],
  // },
  {
    label: "Payment",
    params: "financialStatus",
    items: [
      { id: FinancialStatus.AUTHORIZED, label: "Authorized" },
      { id: FinancialStatus.EXPIRED, label: "Expired" },
      { id: FinancialStatus.PAID, label: "Paid" },
      { id: FinancialStatus.PARTIALLY_PAID, label: "Partially paid" },
      { id: FinancialStatus.PARTIALLY_REFUNDED, label: "Partially refunded" },
      { id: FinancialStatus.PENDING, label: "Pending" },
      { id: FinancialStatus.REFUNDED, label: "Refunded" },
      { id: FinancialStatus.VOIDED, label: "Voided" },
    ],
  },
  {
    label: "Fulfillment",
    params: "fulfillmentStatus",
    items: [
      { id: FulfillmentStatus.FULFILLED, label: "Fulfilled" },
      { id: FulfillmentStatus.UNFULFILLED, label: "Unfulfilled" },
      {
        id: FulfillmentStatus.PARTIALLY_FULFILLED,
        label: "Partially fulfilled",
      },
      { id: FulfillmentStatus.SCHEDULED, label: "Scheduled" },
      { id: FulfillmentStatus.ON_HOLD, label: "On hold" },
      { id: FulfillmentStatus.REQUEST_DECLINED, label: "Request declined" },
      {
        id: FulfillmentStatus.PENDING_FULFILLMENT,
        label: "Pending fulfillment",
      },
    ],
  },
  {
    label: "Delivery",
    params: "deliveryStatus",
    items: [
      { id: DeliveryStatus.IN_TRANSIT, label: "In transit" },
      { id: DeliveryStatus.OUT_FOR_DELIVERY, label: "Out for delivery" },
      { id: DeliveryStatus.ATTEMPTED_DELIVERY, label: "Attempted delivery" },
      { id: DeliveryStatus.DELAYED, label: "Delayed" },
      { id: DeliveryStatus.FAILURE, label: "Failure" },
      { id: DeliveryStatus.DELIVERED, label: "Delivered" },
      { id: DeliveryStatus.READY_FOR_PICKUP, label: "Ready for pickup" },
    ],
  },
  // {
  //   label: "Return",
  //   params: "return",
  //   items: [
  //     { id: RETURN.REQUESTED, label: "Return requested" },
  //     { id: RETURN.IN_PROGRESS, label: "Return in progress" },
  //     { id: RETURN.CLOSED, label: "Return closed" },
  //   ],
  // },
];
