import { Mic, FileText, Video, BarChart2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface FileTypeIconProps {
  type: string;
  className?: string;
  size?: number;
}

const iconMap: Record<string, React.ElementType> = {
  audio:        Mic,
  document:     FileText,
  video:        Video,
  pdf:          FileText,
  presentation: BarChart2,
};

export default function FileTypeIcon({ type, className, size = 20 }: FileTypeIconProps) {
  const Icon = iconMap[type] ?? FileText;
  return <Icon size={size} className={cn("text-primary-500", className)} />;
}
