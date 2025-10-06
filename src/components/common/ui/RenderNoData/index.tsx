import { cn } from "@/utils";

interface Props {
  content: string;
  classWrapper?: string;
  height?: string;
}

export const RenderNoData = (props: Props) => {
  const { content, classWrapper, height = "h-[300px]" } = props;
  return (
    <div
      className={cn("flex items-center justify-center", height, classWrapper)}
    >
      <p className="text-xl font-semibold text-black">{content}</p>
    </div>
  );
};
