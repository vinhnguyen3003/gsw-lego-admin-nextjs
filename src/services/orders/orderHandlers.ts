import { ApiResponse } from "@/types/api";
import { PaginatedResponse } from "@/types/common";
import { OrderListPayload } from "@/types/orders/orders.payload";
import {
  OrderItemResponse,
  OrderStatsResponse,
} from "@/types/orders/orders.response";

import { orderServices } from "./orderServices";

export const getOrders = async (
  params?: OrderListPayload,
): Promise<ApiResponse<PaginatedResponse<Array<OrderItemResponse>>>> => {
  const response = await orderServices.getOrders(params);

  return response.data;
};

export const getOrderStats = async (
  params?: OrderListPayload,
): Promise<ApiResponse<OrderStatsResponse>> => {
  const response = await orderServices.getOrderStats(params);

  return response.data;
};

export const getOrderDetail = async (
  orderId: string,
): Promise<ApiResponse<OrderItemResponse>> => {
  const response = await orderServices.getOrderDetail(orderId);

  return response.data;
};
