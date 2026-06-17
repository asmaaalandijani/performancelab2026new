"use client";
import { useState, useRef, useEffect } from "react";
import { Download, FileText, Sheet, Printer, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface ExportOption {
  label: string;
  description: string;
  icon: React.ElementType;
  action: () => void;
}

interface ExportMenuProps {
  filename: string;
  csvData: () => string;
}

function downloadFile(content: string, filename: string, mime: string) {
  const blob = new Blob(["﻿" + content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function ExportMenu({ filename, csvData }: ExportMenuProps) {
  const [open, setOpen] = useState(false);
  const [exported, setExported] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function triggerExport(type: string, action: () => void) {
    action();
    setExported(type);
    setOpen(false);
    setTimeout(() => setExported(null), 2000);
  }

  const options: ExportOption[] = [
    {
      label: "تصدير CSV",
      description: "بيانات جدولية متوافقة مع Excel",
      icon: Sheet,
      action: () => downloadFile(csvData(), `${filename}.csv`, "text/csv;charset=utf-8"),
    },
    {
      label: "تصدير PDF",
      description: "طباعة التقرير أو حفظه كـ PDF",
      icon: FileText,
      action: () => window.print(),
    },
    {
      label: "طباعة",
      description: "إرسال التقرير للطابعة مباشرة",
      icon: Printer,
      action: () => window.print(),
    },
  ];

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg border transition-colors",
          exported
            ? "bg-primary-500 text-white border-primary-500"
            : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50 hover:border-gray-300"
        )}
      >
        <Download size={15} />
        {exported ? `تم تصدير ${exported} ✓` : "تصدير التقرير"}
        {!exported && <ChevronDown size={13} className={cn("transition-transform", open && "rotate-180")} />}
      </button>

      {open && (
        <div className="absolute left-0 top-full mt-1.5 w-56 bg-white rounded-xl border border-gray-100 shadow-lg z-20 py-1.5 overflow-hidden">
          {options.map((opt) => (
            <button
              key={opt.label}
              onClick={() => triggerExport(opt.label, opt.action)}
              className="w-full flex items-start gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-right"
            >
              <opt.icon size={16} className="text-primary-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-800">{opt.label}</p>
                <p className="text-xs text-gray-400 mt-0.5">{opt.description}</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
