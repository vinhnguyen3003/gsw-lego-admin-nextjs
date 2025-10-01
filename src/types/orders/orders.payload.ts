import { DefaultTableParams, TableSearchParams } from "../common";
import {
  DeliveryStatus,
  FinancialStatus,
  FulfillmentStatus,
} from "./orders.type";

export interface ExportOrderParams extends TableSearchParams {
  type: string;
}

export interface OrderListPayload extends DefaultTableParams {
  orderId?: string;
  financialStatus?: FinancialStatus;
  fulfillmentStatus?: FulfillmentStatus;
  deliveryStatus?: DeliveryStatus;
  keyword?: string;
}
