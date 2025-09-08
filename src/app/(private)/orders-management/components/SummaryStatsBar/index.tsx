import { FlexLayout } from "@/components/common/ui/FlexLayout";

import { orderStats } from "./constants";
import ReportPeriodPicker from "./ReportPeriodPicker";
import StatsItem from "./StatsItem";

const SummaryStatsBar = () => {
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
