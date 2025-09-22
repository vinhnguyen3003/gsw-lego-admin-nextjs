"use client";

import { FlexLayout } from "@/components/common/ui/FlexLayout";
import { SkeletonCustom } from "@/components/common/ui/SkeletonCustom";

import { useGetOrderStats } from "../../hooks";
import ReportPeriodPicker from "./ReportPeriodPicker";
import StatsItem from "./StatsItem";

const SummaryStatsBar = () => {
  const { stats, isLoading } = useGetOrderStats();

  const orderStats: {
    label: string;
    value: number;
    tooltipTitle: string;
    tooltipContent: string;
  }[] = [
    {
      label: "Orders",
      value: stats.totalOrders,
      tooltipTitle: "Orders",
      tooltipContent: "Total orders placed",
    },
    // {
    //   label: "Returns",
    //   value: 32,
    //   tooltipTitle: "Returns",
    //   tooltipContent: "Number of returned orders",
    // },
    {
      label: "Orders fulfilled",
      value: stats.totalFulfilledOrders,
      tooltipTitle: "Orders fulfilled",
      tooltipContent: "Orders that have been fulfilled",
    },
    {
      label: "Orders delivered",
      value: stats.totalDeliveredOrders,
      tooltipTitle: "Orders delivered",
      tooltipContent: "Orders confirmed delivered",
    },
    // {
    //   label: "Order to fulfillment time",
    //   value: 32,
    //   tooltipTitle: "Order to fulfillment time",
    //   tooltipContent: "Average time from order to fulfillment",
    // },
  ];

  if (isLoading) return <SkeletonCustom height="h-[170px]" />;

  return (
    <FlexLayout
      gap="gap-6"
      backgroundColor="bg-neutral-white"
      className="divide-x divide-neutral-100 rounded-lg border border-neutral-100 px-6 py-4 shadow"
    >
      <div className="flex-1 px-4">
        <ReportPeriodPicker />
      </div>

      {orderStats.map(({ label, value, tooltipTitle, tooltipContent }) => (
        <div key={label} className="flex-1 pr-6">
          <StatsItem
            title={label}
            value={value}
            tooltipTitle={tooltipTitle}
            tooltipDescription={tooltipContent}
          />
        </div>
      ))}
    </FlexLayout>
  );
};

export default SummaryStatsBar;
