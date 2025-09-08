export const ORDER = {
  OPEN: "open",
  ARCHIVED: "archived",
  CANCELED: "canceled",
  CLOSED: "closed",
} as const;

export const PAYMENT = {
  AUTHORIZED: "authorized",
  DUE: "due",
  EXPIRED: "expired",
  PAID: "paid",
  PARTIALLY_REFUNDED: "partially_refunded",
  PENDING: "pending",
  REFUNDED: "refunded",
  UNPAID: "unpaid",
  VOIDED: "voided",
} as const;

export const FULFILLMENT = {
  FULFILLED: "fulfilled",
  UNFULFILLED: "unfulfilled",
  PARTIALLY_FULFILLED: "partially_fulfilled",
  SCHEDULED: "scheduled",
  ON_HOLD: "on_hold",
  REQUEST_DECLINED: "request_declined",
} as const;

export const DELIVERY = {
  IN_TRANSIT: "in_transit",
  OUT_FOR_DELIVERY: "out_for_delivery",
  ATTEMPTED_DELIVERY: "attempted_delivery",
  DELAYED: "delayed",
  FAILED_DELIVERY: "failed_delivery",
  DELIVERED: "delivered",
  TRACKING_ADDED: "tracking_added",
} as const;

export const RETURN = {
  REQUESTED: "return_requested",
  IN_PROGRESS: "return_in_progress",
  CLOSED: "return_closed",
} as const;
