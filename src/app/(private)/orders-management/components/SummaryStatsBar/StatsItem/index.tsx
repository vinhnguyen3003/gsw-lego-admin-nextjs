import { FlexLayout } from "@/components/common/ui/FlexLayout";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/Tooltip";

interface StatsItemProps {
  title: string;
  value: string | number;
  tooltipTitle?: string;
  tooltipDescription?: string;
}

const StatsItem = (props: StatsItemProps) => {
  const { title, value, tooltipDescription, tooltipTitle } = props;

  const titleElement = (
    <div className="w-fit border-b border-dashed pb-2 whitespace-nowrap">
      <span className="text-sm font-semibold">{title}</span>
    </div>
  );

  return (
    <FlexLayout
      key={title}
      direction="column"
      gap="gap-4"
      className="h-full w-full rounded-xl px-6 py-2 hover:bg-neutral-50"
    >
      {tooltipDescription || tooltipTitle ? (
        <Tooltip>
          <TooltipTrigger asChild>{titleElement}</TooltipTrigger>
          <TooltipContent
            side="bottom"
            align="start"
            showTooltipArrow={false}
            className="bg-neutral-white space-y-2 px-4 py-3 shadow-lg lg:w-60"
          >
            {tooltipTitle && (
              <h4 className="text-sm font-semibold">{tooltipTitle}</h4>
            )}
            <p>{tooltipDescription}</p>
          </TooltipContent>
        </Tooltip>
      ) : (
        titleElement
      )}
      <p className="font-medium">{value}</p>
    </FlexLayout>
  );
};

export default StatsItem;
