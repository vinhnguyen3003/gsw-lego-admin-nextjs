import {
  FinancialStatus,
  FulfillmentStatus,
  OrderItem,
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
  financialStatus: FinancialStatus;
  fulfillmentStatus: FulfillmentStatus;
  items: OrderItem[];
  name: string;
  shippingAddress: ShippingAddress;
  totalPrice: TotalPrice;
  updatedAt: string;
}
