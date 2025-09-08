import {
  FinancialStatus,
  FulfillmentStatus,
  ShopifyStatus,
} from "@/types/orders/orders.type";

const DEFAULT_CLASS = "bg-neutral-100 text-neutral-500 border-0";

export const getStatusClassName = (status: ShopifyStatus) => {
  switch (status) {
    // Fulfillment statuses
    case FulfillmentStatus.FULFILLED:
      return "bg-success-50 border-success-200 text-success-700";

    case FulfillmentStatus.PARTIALLY_FULFILLED:
    case FulfillmentStatus.PENDING_FULFILLMENT:
    case FulfillmentStatus.ON_HOLD:
    case FulfillmentStatus.UNFULFILLED:
      return "bg-warning-50 border-warning-200 text-warning-700";

    case FulfillmentStatus.REQUEST_DECLINED:
      return "bg-danger-50 border-danger-100 text-danger-600";

    case FulfillmentStatus.RESTOCKED:
    case FulfillmentStatus.SCHEDULED:
    case FulfillmentStatus.OPEN:
      return "bg-info-50 border-info-200 text-info-700";

    // Financial statuses
    case FinancialStatus.AUTHORIZED:
      return "bg-info-50 border-info-200 text-info-700";
    case FinancialStatus.EXPIRED:
      return "bg-neutral-100 text-neutral-500 border-0";
    case FinancialStatus.PAID:
      return "bg-success-50 border-success-200 text-success-700";
    case FinancialStatus.PARTIALLY_PAID:
    case FinancialStatus.PARTIALLY_REFUNDED:
    case FinancialStatus.PENDING:
      return "bg-warning-50 border-warning-200 text-warning-700";
    case FinancialStatus.REFUNDED:
    case FinancialStatus.VOIDED:
      return "bg-danger-50 border-danger-100 text-danger-600";

    default:
      return DEFAULT_CLASS;
  }
};
