import { DefaultTableParams } from "../common";
import {
  DeliveryStatus,
  FinancialStatus,
  FulfillmentStatus,
} from "./orders.type";

export interface OrderListPayload extends DefaultTableParams {
  orderId?: string;
  financialStatus?: FinancialStatus;
  fulfillmentStatus?: FulfillmentStatus;
  deliveryStatus?: DeliveryStatus;
  keyword?: string;
}
