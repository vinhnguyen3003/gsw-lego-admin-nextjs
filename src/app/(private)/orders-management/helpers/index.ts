import {
  DeliveryStatus,
  FinancialStatus,
  FulfillmentStatus,
  OrderStatus,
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

    // Order statuses
    case OrderStatus.ORDER_CREATED:
      return "bg-success-50 border-success-200 text-success-700";
    case OrderStatus.SHOPIFY_PROCESSING:
      return "bg-info-50 border-info-200 text-info-700";
    case OrderStatus.SUBMITTED: // also covers DeliveryStatus.SUBMITTED (same literal)
      return "bg-info-50 border-info-200 text-info-700";
    case OrderStatus.FAILED:
      return "bg-danger-50 border-danger-100 text-danger-600";

    // Delivery statuses
    // Note: DeliveryStatus.FULFILLED shares the same literal as FulfillmentStatus.FULFILLED and is already handled above.
    case DeliveryStatus.DELIVERED:
    case DeliveryStatus.CONFIRMED:
    case DeliveryStatus.MARKED_AS_FULFILLED:
    case DeliveryStatus.PICKED_UP:
      return "bg-success-50 border-success-200 text-success-700";

    case DeliveryStatus.IN_TRANSIT:
    case DeliveryStatus.OUT_FOR_DELIVERY:
    case DeliveryStatus.READY_FOR_PICKUP:
    case DeliveryStatus.LABEL_PRINTED:
    case DeliveryStatus.LABEL_PURCHASED:
      return "bg-info-50 border-info-200 text-info-700";

    case DeliveryStatus.ATTEMPTED_DELIVERY:
    case DeliveryStatus.DELAYED:
      return "bg-warning-50 border-warning-200 text-warning-700";

    case DeliveryStatus.CANCELED:
    case DeliveryStatus.FAILURE:
    case DeliveryStatus.NOT_DELIVERED:
    case DeliveryStatus.LABEL_VOIDED:
      return "bg-danger-50 border-danger-100 text-danger-600";

    default:
      return DEFAULT_CLASS;
  }
};
