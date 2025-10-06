/* eslint-disable no-unused-vars */

export type ShopifyStatus =
  | FinancialStatus
  | FulfillmentStatus
  | OrderStatus
  | DeliveryStatus;

export enum FulfillmentStatus {
  FULFILLED = "fulfilled",
  PARTIALLY_FULFILLED = "partially_fulfilled",
  PENDING_FULFILLMENT = "pending_fulfillment",
  REQUEST_DECLINED = "request_declined",
  RESTOCKED = "restocked",
  SCHEDULED = "scheduled",
  ON_HOLD = "on_hold",
  UNFULFILLED = "unfulfilled",
  OPEN = "open",
}

export enum FinancialStatus {
  AUTHORIZED = "authorized",
  EXPIRED = "expired",
  PAID = "paid",
  PARTIALLY_PAID = "partially_paid",
  PARTIALLY_REFUNDED = "partially_refunded",
  PENDING = "pending",
  REFUNDED = "refunded",
  VOIDED = "voided",
}

export enum OrderStatus {
  SUBMITTED = "submitted",
  SHOPIFY_PROCESSING = "shopify_processing",
  ORDER_CREATED = "order_created",
  FAILED = "failed",
}

export enum DeliveryStatus {
  ATTEMPTED_DELIVERY = "attempted_delivery",
  CANCELED = "canceled",
  CONFIRMED = "confirmed",
  DELAYED = "delayed",
  DELIVERED = "delivered",
  FAILURE = "failure",
  FULFILLED = "fulfilled",
  IN_TRANSIT = "in_transit",
  LABEL_PRINTED = "label_printed",
  LABEL_PURCHASED = "label_purchased",
  LABEL_VOIDED = "label_voided",
  MARKED_AS_FULFILLED = "marked_as_fulfilled",
  NOT_DELIVERED = "not_delivered",
  OUT_FOR_DELIVERY = "out_for_delivery",
  PICKED_UP = "picked_up",
  READY_FOR_PICKUP = "ready_for_pickup",
  SUBMITTED = "submitted",
}

export interface OriginalUnitPriceSetType {
  shopMoney: {
    amount: number;
  };
}
export interface OrderItem {
  id: string;
  title: string;
  quantity: number;
  image?: {
    url: string;
  };
  variant?: {
    id: string;
    position: number;
    selectedOptions: SelectedOption[];
  };
  originalUnitPriceSet: OriginalUnitPriceSetType;
}

export interface SelectedOption {
  name: string;
  value: string;
}

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  address1: string;
  city: string;
  countryCode: string;
  phone: string;
}

export interface TotalPrice {
  amount: string; // Numeric string for precision
  currencyCode: string;
}
