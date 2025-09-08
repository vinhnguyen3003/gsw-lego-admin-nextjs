import { DELIVERY, FULFILLMENT, PAYMENT } from "@/constants/order";

export const filterTools = [
  // {
  //   label: "Order",
  //   params: "order",
  //   items: [
  //     { id: ORDER.OPEN, label: "Open" },
  //     { id: ORDER.ARCHIVED, label: "Archived" },
  //     { id: ORDER.CANCELED, label: "Canceled" },
  //     { id: ORDER.CLOSED, label: "Closed" },
  //   ],
  // },
  {
    label: "Payment",
    params: "payment",
    items: [
      { id: PAYMENT.AUTHORIZED, label: "Authorized" },
      { id: PAYMENT.DUE, label: "Due" },
      { id: PAYMENT.EXPIRED, label: "Expired" },
      { id: PAYMENT.PAID, label: "Paid" },
      { id: PAYMENT.PARTIALLY_REFUNDED, label: "Partially refunded" },
      { id: PAYMENT.PENDING, label: "Pending" },
      { id: PAYMENT.REFUNDED, label: "Refunded" },
      { id: PAYMENT.UNPAID, label: "Unpaid" },
      { id: PAYMENT.VOIDED, label: "Voided" },
    ],
  },
  {
    label: "Fulfillment",
    params: "fulfillment",
    items: [
      { id: FULFILLMENT.FULFILLED, label: "Fulfilled" },
      { id: FULFILLMENT.UNFULFILLED, label: "Unfulfilled" },
      { id: FULFILLMENT.PARTIALLY_FULFILLED, label: "Partially fulfilled" },
      { id: FULFILLMENT.SCHEDULED, label: "Scheduled" },
      { id: FULFILLMENT.ON_HOLD, label: "On hold" },
      { id: FULFILLMENT.REQUEST_DECLINED, label: "Request declined" },
    ],
  },
  {
    label: "Delivery",
    params: "delivery",
    items: [
      { id: DELIVERY.IN_TRANSIT, label: "In transit" },
      { id: DELIVERY.OUT_FOR_DELIVERY, label: "Out for delivery" },
      { id: DELIVERY.ATTEMPTED_DELIVERY, label: "Attempted delivery" },
      { id: DELIVERY.DELAYED, label: "Delayed" },
      { id: DELIVERY.FAILED_DELIVERY, label: "Failed delivery" },
      { id: DELIVERY.DELIVERED, label: "Delivered" },
      { id: DELIVERY.TRACKING_ADDED, label: "Tracking added" },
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
