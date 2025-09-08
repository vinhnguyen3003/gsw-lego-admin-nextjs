import { AxiosResponse } from "axios";

import { DefaultTableParams } from "@/types/common";
import { OrderListPayload } from "@/types/orders/orders.payload";

import axiosClient from "..";

export const orderServices = {
  getOrders: (params?: OrderListPayload): Promise<AxiosResponse> =>
    axiosClient.get("/orders", { params }),

  getOrderStats: (params?: DefaultTableParams): Promise<AxiosResponse> =>
    axiosClient.get("/orders/stats", { params }),

  getOrderDetail: (orderId: string): Promise<AxiosResponse> =>
    axiosClient.get("/orders/details", { params: { orderId } }),
};
