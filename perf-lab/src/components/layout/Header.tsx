"use client";
import { Bell, Settings } from "lucide-react";
import { useRole, ROLE_LABELS, type Role } from "@/contexts/RoleContext";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

interface HeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export default function Header({ title, subtitle, action }: HeaderProps) {
  const { role, setRole } = useRole();
  const router = useRouter();

  return (
    <header className="bg-white border-b border-gray-100 px-6 py-3 flex items-center justify-between sticky top-0 z-10 gap-4">
      <div className="min-w-0">
        <h1 className="text-lg font-bold text-gray-900 truncate">{title}</h1>
        {subtitle && <p className="text-xs text-gray-500 truncate">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-2 flex-shrink-0">
        {action && <div className="ml-2">{action}</div>}
        {/* Role switcher */}
        <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden text-xs font-medium">
          {(["teacher", "school", "moe"] as Role[]).map((r) => (
            <button
              key={r}
              onClick={() => { setRole(r); router.push("/"); }}
              className={cn(
                "px-3 py-1.5 transition-colors",
                role === r
                  ? "bg-primary-500 text-white"
                  : "text-gray-500 hover:bg-gray-50"
              )}
            >
              {ROLE_LABELS[r]}
            </button>
          ))}
        </div>

        <button className="relative w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
          <Bell size={15} className="text-gray-400" />
          <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-red-400 rounded-full" />
        </button>

        <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
          <Settings size={15} className="text-gray-400" />
        </button>

        <div className="hidden lg:flex items-center gap-1.5 bg-gray-50 border border-gray-200 text-gray-500 text-xs font-medium px-2.5 py-1.5 rounded-lg">
          الفصل الأول 1446هـ
        </div>
      </div>
    </header>
  );
}
