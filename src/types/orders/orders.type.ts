/* eslint-disable no-unused-vars */

export type ShopifyStatus = FinancialStatus | FulfillmentStatus;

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
