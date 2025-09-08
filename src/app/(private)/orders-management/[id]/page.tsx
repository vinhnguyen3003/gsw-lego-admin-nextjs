"use client";

import { ChevronLeft } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { Fragment } from "react";

import { ButtonCustom } from "@/components/common/form/button";
import { SkeletonCustom } from "@/components/common/ui/SkeletonCustom";

import { AdminHeader } from "../../AdminHeader";
import { useGetOrderDetail } from "../hooks";
import { CustomerInfoSidebar } from "./components/CustomerInfoSidebar";
import { FulfillmentCard } from "./components/FulfillmentCard";
import { OrderDetailHeader } from "./components/OrderDetailHeader";
import { PaymentSummary } from "./components/PaymentSummary";

const OrderDetailPage = () => {
  const params = useParams();
  const router = useRouter();
  const { id } = params;

  const { order, isLoading } = useGetOrderDetail(id?.toString());

  const handleBackToList = () => {
    router.push("/orders-management");
  };

  if (isLoading) return <SkeletonCustom />;

  return (
    <Fragment>
      <AdminHeader titlePage="Orders Mangement" />
      <ButtonCustom
        variant="secondary"
        className="w-fit"
        onClick={handleBackToList}
      >
        <ChevronLeft className="h-5 w-5" />
      </ButtonCustom>

      <main className="grid grid-cols-12 gap-3">
        <div className="col-span-8 space-y-4">
          <OrderDetailHeader data={order} />
          <FulfillmentCard data={order} />
          <PaymentSummary data={order} />
        </div>
        <div className="col-span-4">
          <CustomerInfoSidebar data={order} />
        </div>
      </main>
    </Fragment>
  );
};

export default OrderDetailPage;
