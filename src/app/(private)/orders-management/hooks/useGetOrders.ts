"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import {
  DEFAULT_PAGE_SIZE,
  DEFAULT_PAGINATION_RESPONSE,
} from "@/constants/common";
import { QUERY_PARAMS } from "@/constants/query";
import { handleAxiosError } from "@/helpers/axios";
import { getOrders } from "@/services/orders/orderHandlers";
import { PaginatedResponse, SORT_DIRECTIONS } from "@/types/common";
import { OrderListPayload } from "@/types/orders/orders.payload";
import { OrderItemResponse } from "@/types/orders/orders.response";
import {
  DeliveryStatus,
  FinancialStatus,
  FulfillmentStatus,
} from "@/types/orders/orders.type";

export const useGetOrders = () => {
  const [orders, setOrders] = useState<PaginatedResponse<OrderItemResponse[]>>(
    DEFAULT_PAGINATION_RESPONSE,
  );

  const [isLoading, setIsLoading] = useState<boolean>(true);

  const searchParams = useSearchParams();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const queryParams = Object.fromEntries(searchParams.entries());

        const offsetParam = searchParams.get(QUERY_PARAMS.OFFSET);
        const rowsParam = searchParams.get(QUERY_PARAMS.ROWS);

        const offset = offsetParam
          ? (Number(offsetParam) - 1) * (Number(rowsParam) || DEFAULT_PAGE_SIZE)
          : undefined;

        const payload: OrderListPayload = {
          ...queryParams,
          offset,
          limit: rowsParam ? Number(rowsParam) : undefined,
          financialStatus:
            (queryParams.financialStatus as FinancialStatus) || undefined,
          fulfillmentStatus:
            (queryParams.fulfillmentStatus as FulfillmentStatus) || undefined,
          deliveryStatus:
            (queryParams.deliveryStatus as DeliveryStatus) || undefined,
          orderId: queryParams.orderId || undefined,
          keyword: queryParams.keyword || undefined,
          // optional timeframe + sort
          fromDate: queryParams.fromDate || undefined,
          toDate: queryParams.toDate || undefined,
          sort: (queryParams.sort as SORT_DIRECTIONS) || undefined,
        } as OrderListPayload;

        const response = await getOrders(payload);

        if (!response.success) {
          toast.error(response.message || "Failed to load orders");
          return;
        }

        setOrders(response.data);
      } catch (error) {
        const errorMessage = handleAxiosError(error);
        toast.error(errorMessage);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [searchParams]);

  return { orders, isLoading };
};
