import { cn } from "@/lib/utils";
import { MotorsportStripes } from "./MotorsportStripes";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  italic?: boolean;
  showStripes?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  italic = true,
  showStripes = true,
  className,
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "mb-3 inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] uppercase",
            isDark ? "text-white/90" : "text-[#080B0D]"
          )}
        >
          {showStripes && <MotorsportStripes size="sm" />}
          <span>{eyebrow}</span>
        </div>
      )}
      <h2
        className={cn(
          "font-extrabold tracking-[-0.025em] leading-[1.08]",
          italic && "italic",
          "text-[clamp(1.85rem,3.2vw,2.85rem)]",
          isDark ? "text-white" : "text-[#080B0D]"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-3.5 text-sm leading-relaxed sm:text-base",
            isDark ? "text-[#B8B8B8]" : "text-[#555555]"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
