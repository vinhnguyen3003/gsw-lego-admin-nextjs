import {
  DeliveryStatus,
  FinancialStatus,
  FulfillmentStatus,
  OrderItem,
  OrderStatus,
  ShippingAddress,
  TotalPrice,
} from "./orders.type";

export interface OrderItemResponse {
  _id: string;
  externalId: string;
  __v: number;
  createdAt: string;
  deletedAt: string | null;
  email: string;
  status: OrderStatus;
  deliveryStatus: DeliveryStatus;
  financialStatus: FinancialStatus;
  fulfillmentStatus: FulfillmentStatus;
  items: OrderItem[];
  name: string;
  shippingAddress?: ShippingAddress;
  totalPrice: TotalPrice;
  updatedAt: string;
}

export interface OrderStatsResponse {
  totalOrders: number;
  totalFulfilledOrders: number;
  totalDeliveredOrders: number;
  totalPaidNotDeliveredOrders: number;
  totalCompletedOrders: number;
}
