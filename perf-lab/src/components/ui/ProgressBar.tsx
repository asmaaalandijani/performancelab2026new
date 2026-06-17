import { cn, getScoreBarColor } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  className?: string;
  colorOverride?: string;
  size?: "sm" | "md";
}

export default function ProgressBar({
  value,
  max = 100,
  label,
  showValue = true,
  className,
  colorOverride,
  size = "md",
}: ProgressBarProps) {
  const pct = Math.min((value / max) * 100, 100);
  const barColor = colorOverride ?? getScoreBarColor(value);

  return (
    <div className={cn("w-full", className)}>
      {(label || showValue) && (
        <div className="flex justify-between items-center mb-1">
          {label && <span className="text-sm text-gray-600">{label}</span>}
          {showValue && (
            <span className="text-sm font-semibold text-gray-800">{value}</span>
          )}
        </div>
      )}
      <div
        className={cn(
          "w-full bg-gray-100 rounded-full overflow-hidden",
          size === "sm" ? "h-1.5" : "h-2.5"
        )}
      >
        <div
          className={cn("h-full rounded-full transition-all duration-500", barColor)}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
