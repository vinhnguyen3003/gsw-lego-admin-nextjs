"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { ORDER_QUERY_PARAMS } from "@/constants/order";
import { handleAxiosError } from "@/helpers/axios";
import { getOrderStats } from "@/services/orders/orderHandlers";
import { DefaultTableParams } from "@/types/common";
import { OrderListPayload } from "@/types/orders/orders.payload";
import { OrderStatsResponse } from "@/types/orders/orders.response";

const DEFAULT_STATS: OrderStatsResponse = {
  totalOrders: 0,
  totalFulfilledOrders: 0,
  totalDeliveredOrders: 0,
  totalPaidNotDeliveredOrders: 0,
  totalCompletedOrders: 0,
};

export const useGetOrderStats = () => {
  const [stats, setStats] = useState<OrderStatsResponse>(DEFAULT_STATS);
  const searchParams = useSearchParams();
  const fromDateStats = searchParams.get(ORDER_QUERY_PARAMS.FROM_DATE_STATS);
  const toDateStats = searchParams.get(ORDER_QUERY_PARAMS.TO_DATE_STATS);

  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const payload: Partial<OrderListPayload & DefaultTableParams> = {
          fromDate: fromDateStats || undefined,
          toDate: toDateStats || undefined,
        };

        const response = await getOrderStats(
          payload as unknown as OrderListPayload,
        );

        if (!response.success) {
          toast.error(response.message || "Failed to load order stats");
          return;
        }

        setStats(response.data);
      } catch (error) {
        const errorMessage = handleAxiosError(error);
        toast.error(errorMessage);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [fromDateStats, toDateStats]);

  return { stats, isLoading };
};
