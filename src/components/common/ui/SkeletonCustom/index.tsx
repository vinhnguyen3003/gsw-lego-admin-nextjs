import { Skeleton } from "@/components/ui/Skeleton";
import { cn } from "@/utils";

interface Props {
  className?: string;
  width?: string;
  height?: string;
  backgroundColor?: string;
}
export const SkeletonCustom = (props: Props) => {
  const {
    width = "w-full",
    height = "h-[800px]",
    backgroundColor = "bg-neutral-100",
    className,
  } = props;
  return <Skeleton className={cn(className, width, height, backgroundColor)} />;
};
