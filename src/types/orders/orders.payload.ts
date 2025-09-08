import { DefaultTableParams } from "../common";
import { FinancialStatus, FulfillmentStatus } from "./orders.type";

export interface OrderListPayload extends DefaultTableParams {
  orderId?: string;
  financialStatus?: FinancialStatus;
  fulfillmentStatus?: FulfillmentStatus;
}
