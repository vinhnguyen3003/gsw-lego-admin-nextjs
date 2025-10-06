import { cn } from "@/utils/index";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "focus-visible:outline-none",
        "h-12 w-full",
        "disabled:bg-neutral-50",
        "text-base font-medium text-black",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
