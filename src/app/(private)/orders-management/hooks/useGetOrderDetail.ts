"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import { handleAxiosError } from "@/helpers/axios";
import { getOrderDetail } from "@/services/orders/orderHandlers";
import { OrderItemResponse } from "@/types/orders/orders.response";

export const useGetOrderDetail = (orderId?: string) => {
  const [order, setOrder] = useState<OrderItemResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!orderId) return;

    const fetchData = async () => {
      try {
        const response = await getOrderDetail(orderId);

        if (!response.success) {
          toast.error(response.message || "Failed to load order detail");
          return;
        }

        setOrder(response.data);
      } catch (error) {
        const errorMessage = handleAxiosError(error);
        toast.error(errorMessage);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [orderId]);

  return { order, isLoading };
};
