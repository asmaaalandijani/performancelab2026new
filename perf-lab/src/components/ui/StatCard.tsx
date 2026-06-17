import { cn } from "@/lib/utils";
import { LucideIcon, TrendingUp } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  unit?: string;
  change?: string;
  changePositive?: boolean;
  icon: LucideIcon;
  className?: string;
  /** kept for compatibility but ignored — all icons render in primary-500 */
  iconColor?: string;
  iconBg?: string;
}

export default function StatCard({
  title,
  value,
  unit,
  change,
  changePositive = true,
  icon: Icon,
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "bg-white rounded-xl p-5 card-shadow border border-gray-100 flex items-start gap-4",
        className
      )}
    >
      <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
        <Icon size={22} className="text-primary-500" />
      </div>
      <div className="min-w-0">
        <p className="text-sm text-gray-500 truncate">{title}</p>
        <div className="flex items-baseline gap-1 mt-0.5">
          <span className="text-2xl font-bold text-gray-900">{value}</span>
          {unit && <span className="text-sm text-gray-500">{unit}</span>}
        </div>
        {change && (
          <div
            className={cn(
              "flex items-center gap-1 text-xs font-medium mt-1",
              changePositive ? "text-primary-600" : "text-red-500"
            )}
          >
            <TrendingUp size={11} className={changePositive ? "" : "rotate-180"} />
            {change}
          </div>
        )}
      </div>
    </div>
  );
}
