import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(n: number): string {
  if (n >= 1000) return (n / 1000).toFixed(1) + "ك";
  return n.toString();
}

export function getScoreColor(score: number): string {
  if (score >= 85) return "text-green-600";
  if (score >= 70) return "text-amber-600";
  return "text-red-500";
}

export function getScoreBg(score: number): string {
  if (score >= 85) return "bg-green-50 text-green-700 border-green-200";
  if (score >= 70) return "bg-amber-50 text-amber-700 border-amber-200";
  return "bg-red-50 text-red-700 border-red-200";
}

export function getScoreBarColor(score: number): string {
  if (score >= 85) return "bg-primary-500";
  if (score >= 70) return "bg-amber-400";
  return "bg-red-400";
}

export function getGradeBadge(grade: string): string {
  const map: Record<string, string> = {
    ابتدائي: "bg-blue-50 text-blue-700 border-blue-200",
    متوسط: "bg-violet-50 text-violet-700 border-violet-200",
    ثانوي: "bg-orange-50 text-orange-700 border-orange-200",
  };
  return map[grade] ?? "bg-gray-100 text-gray-700";
}

export function getFileIcon(type: string): string {
  const map: Record<string, string> = {
    audio: "🎙️",
    document: "📄",
    video: "🎥",
    pdf: "📕",
    presentation: "📊",
  };
  return map[type] ?? "📎";
}
