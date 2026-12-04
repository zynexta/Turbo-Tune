import { cn } from "@/lib/utils";

interface MotorsportStripesProps {
  className?: string;
  size?: "sm" | "md";
}

export function MotorsportStripes({
  className,
  size = "sm",
}: MotorsportStripesProps) {
  const dimensions = size === "sm" ? "h-2.5 w-1" : "h-3 w-1.5";

  return (
    <span
      aria-hidden="true"
      className={cn("inline-flex items-center gap-1", className)}
    >
      <span className={cn(dimensions, "-skew-x-[24deg] bg-[#B6FF00]")} />
      <span className={cn(dimensions, "-skew-x-[24deg] bg-[#B6FF00]")} />
      <span className={cn(dimensions, "-skew-x-[24deg] bg-[#B6FF00]")} />
    </span>
  );
}
