"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useRole } from "@/contexts/RoleContext";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Library,
  BarChart3,
  Globe,
  MessageSquare,
  FileText,
  Star,
  ChevronDown,
  User,
  Upload,
  Brain,
} from "lucide-react";
import { useState } from "react";

type NavChild = { label: string; href: string; icon: React.ElementType };
type NavItem =
  | { label: string; href: string; icon: React.ElementType; roles: string[] }
  | { label: string; icon: React.ElementType; roles: string[]; children: NavChild[] };

const navItems: NavItem[] = [
  { label: "الرئيسية",           href: "/",                   icon: LayoutDashboard, roles: ["teacher", "school", "moe"] },
  { label: "لوحة تحكم المدرسة", href: "/admin/school",        icon: BarChart3,       roles: ["school"] },
  { label: "لوحة تحكم الوزارة", href: "/admin/moe",           icon: Globe,           roles: ["moe"] },
  { label: "ملفي الشخصي",       href: "/teachers/t1",         icon: User,            roles: ["teacher"] },
  { label: "تقييم الأعمال",      href: "/teachers/t1/upload",  icon: Upload,          roles: ["teacher"] },
  { label: "المختبر الخاص",     href: "/communities/coach",   icon: Brain,           roles: ["teacher"] },
  {
    label: "مجتمعات التعلم",
    icon: BookOpen,
    roles: ["teacher", "school", "moe"],
    children: [
      { label: "المختبر",           href: "/communities/forum",   icon: FileText },
      { label: "الحالات والقصص",  href: "/communities/cases",   icon: Star },
      { label: "المختصون",         href: "/communities/experts", icon: Users },
      { label: "مكتبة الممارسات", href: "/library",             icon: Library },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { role } = useRole();
  const [communityOpen, setCommunityOpen] = useState(
    pathname.startsWith("/communities") || pathname === "/library"
  );

  const visible = navItems.filter((item) => item.roles.includes(role));

  // Find the nav item with the longest href that is a prefix of the current path.
  // This prevents shorter hrefs (e.g. /teachers/t1) from staying active when a
  // longer sibling (e.g. /teachers/t1/upload) matches.
  const leafHrefs = visible
    .filter((item): item is Extract<NavItem, { href: string }> => "href" in item && item.href !== "/")
    .map((item) => item.href);

  const bestMatch = leafHrefs
    .filter((href) => pathname === href || pathname.startsWith(href + "/"))
    .sort((a, b) => b.length - a.length)[0] ?? null;

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return href === bestMatch;
  }

  return (
    <aside className="w-64 bg-white border-l border-gray-100 flex flex-col shadow-sm min-h-screen">
      {/* Logo */}
      <div className="p-4 border-b border-gray-100 flex items-center gap-3">
        <div className="relative w-12 h-12 flex-shrink-0">
          <Image
            src="/moe-logo.png"
            alt="وزارة التعليم"
            fill
            style={{ objectFit: "contain" }}
            sizes="48px"
            priority
          />
        </div>
        <div>
          <p className="text-xs text-gray-400 leading-none">وزارة التعليم</p>
          <p className="text-sm font-bold text-primary-600 leading-tight mt-0.5">
            مختبر الأداء
          </p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
        {visible.map((item) => {
          if ("children" in item) {
            const isCommunityActive = pathname.startsWith("/communities") || pathname === "/library";
            return (
              <div key={item.label}>
                <button
                  onClick={() => setCommunityOpen(!communityOpen)}
                  className={cn(
                    "w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium sidebar-link",
                    isCommunityActive
                      ? "bg-primary-50 text-primary-600"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <item.icon size={18} />
                    {item.label}
                  </span>
                  <ChevronDown
                    size={15}
                    className={cn("transition-transform", communityOpen && "rotate-180")}
                  />
                </button>
                {communityOpen && (
                  <div className="mr-4 mt-0.5 space-y-0.5 border-r-2 border-primary-100 pr-3">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={cn(
                          "flex items-center gap-2 px-3 py-2 rounded-lg text-sm sidebar-link",
                          pathname === child.href
                            ? "bg-primary-500 text-white font-medium"
                            : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
                        )}
                      >
                        <child.icon size={15} />
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium sidebar-link",
                isActive(item.href)
                  ? "bg-primary-500 text-white shadow-sm"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <item.icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* User */}
      <div className="p-4 border-t border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-primary-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
            {role === "teacher" ? "م" : role === "school" ? "س" : "و"}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-gray-800 truncate">
              {role === "teacher" ? "سارة الزهراني" : role === "school" ? "مدرسة الأميرة نورة" : "مشرف الوزارة"}
            </p>
            <p className="text-xs text-gray-400 truncate">
              {role === "teacher" ? "معلمة رياضيات" : role === "school" ? "إدارة المدرسة" : "admin@moe.edu.sa"}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
