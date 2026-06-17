"use client";
import AppLayout from "@/components/layout/AppLayout";
import StatCard from "@/components/ui/StatCard";
import { teachers, moeStats, schoolStats } from "@/lib/mockData";
import { useRole } from "@/contexts/RoleContext";
import {
  Users, Library, Clock, TrendingUp, Star,
  Award, MessageSquare, CheckCircle, Brain,
  Mic, BarChart2, AlertCircle, BookOpen,
} from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  const { role } = useRole();

  const subtitles: Record<string, string> = {
    teacher: "مرحبًا، سارة — مختبرك الخاص في خدمتك",
    school:  "مدرسة الأميرة نورة — متابعة أداء المعلمين",
    moe:     "الإحصائيات الوطنية — الفصل الأول 1446هـ",
  };

  return (
    <AppLayout title="الرئيسية" subtitle={subtitles[role]}>
      {role === "teacher" && <TeacherView />}
      {role === "school"  && <SchoolView />}
      {role === "moe"     && <MoEView />}
    </AppLayout>
  );
}

/* ─── Teacher ─────────────────────────────────────────── */
function TeacherView() {
  const me = teachers[0];
  const evaluatedUploads = me.uploads.filter((u) => u.status === "evaluated");
  const avgScore = evaluatedUploads.length
    ? Math.round(evaluatedUploads.reduce((s, u) => s + u.aiScore, 0) / evaluatedUploads.length)
    : null;

  return (
    <div className="space-y-6">
      {/* Waveform / Voice interface */}
      <div className="flex flex-col items-center py-6 bg-white rounded-xl border border-gray-100 card-shadow">
        <p className="text-sm text-gray-400 mb-5 font-medium">اضغط للتحدث مع مختبرك الخاص</p>
        <div className="relative flex items-center justify-center mb-6">
          {/* Pulsing rings */}
          <div
            className="absolute rounded-full bg-primary-500/5 animate-ping pointer-events-none"
            style={{ width: 208, height: 208, animationDuration: "3s" }}
          />
          <div
            className="absolute rounded-full bg-primary-500/10 animate-ping pointer-events-none"
            style={{ width: 172, height: 172, animationDuration: "3s", animationDelay: "0.7s" }}
          />
          <div
            className="absolute rounded-full bg-primary-500/15 animate-ping pointer-events-none"
            style={{ width: 140, height: 140, animationDuration: "3s", animationDelay: "1.4s" }}
          />
          {/* Main circle */}
          <Link
            href="/communities/coach"
            className="relative w-28 h-28 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex flex-col items-center justify-center shadow-xl hover:shadow-2xl transition-all hover:scale-105"
          >
            <Mic size={30} className="text-white mb-1" />
            <span className="text-xs text-white/90 font-semibold">ابدأ</span>
          </Link>
        </div>

        {/* Action buttons */}
        <div className="flex justify-center gap-2 w-full px-4">
          {[
            { label: "البيانات",          icon: BarChart2,   href: "/teachers/t1" },
            { label: "خطة تطوير مهني",   icon: TrendingUp,  href: "/teachers/t1/plan" },
            { label: "اختبارات القياس",   icon: CheckCircle, href: "/assessment" },
            { label: "تجارب تفيدني",      icon: Star,        href: "/communities/cases" },
            { label: "حوار مع مجرب",      icon: Users,       href: "/communities/experts" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex flex-col items-center gap-1.5 flex-1 py-3 bg-gray-50 rounded-xl border border-gray-100 hover:border-primary-300 hover:bg-primary-50 transition-all min-w-0"
            >
              <item.icon size={20} className="text-primary-500 flex-shrink-0" />
              <span className="text-xs font-medium text-gray-700 text-center leading-tight">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard title="الحصص المسجلة"      value={me.totalSessions}    icon={Award}         />
        <StatCard title="ساعات التدريب"       value={me.aiCoachHours}     icon={MessageSquare}  />
        <StatCard title="متوسط تقييم AI"      value={avgScore ?? "—"}     icon={Brain}          />
        <StatCard title="سنوات الخبرة"        value={me.experience}       icon={TrendingUp}     />
      </div>
    </div>
  );
}

/* ─── School ──────────────────────────────────────────── */
function SchoolView() {
  const priorityTopics = [
    "تطوير مهارات التفكير الناقد لدى الطلاب",
    "استراتيجيات إدارة الفصل الدراسي الفعّالة",
    "التقييم التكويني وأثره على التحصيل",
    "توظيف التقنية في التدريس",
  ];

  return (
    <div className="space-y-5">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard title="معلمو المدرسة"          value={schoolStats.totalTeachers}        icon={Users}       />
        <StatCard title="نشطون"                  value={schoolStats.activeTeachers}       icon={CheckCircle} />
        <StatCard title="متوسط الأداء"           value={`${schoolStats.avgPerformance}%`} icon={TrendingUp}  />
        <StatCard title="ساعات المختبر"          value={schoolStats.totalAIHours} unit="ساعة" icon={Clock}  />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Priority topics */}
        <div className="bg-white rounded-xl border border-gray-100 card-shadow p-5">
          <h2 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <AlertCircle size={16} className="text-amber-500" />
            مواضيع الأولوية في المختبر
          </h2>
          <div className="space-y-2">
            {priorityTopics.map((topic, i) => (
              <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-gray-50 transition-colors">
                <span className="w-6 h-6 rounded-full bg-primary-100 text-primary-600 text-xs font-bold flex items-center justify-center flex-shrink-0">
                  {i + 1}
                </span>
                <span className="text-sm text-gray-700">{topic}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Lab waveform + quick access */}
        <div className="bg-white rounded-xl border border-gray-100 card-shadow p-5 flex flex-col items-center">
          <p className="text-sm text-gray-400 mb-4 font-medium">استشر مختبر المدرسة</p>
          <div className="relative flex items-center justify-center mb-4">
            <div
              className="absolute rounded-full bg-primary-500/5 animate-ping"
              style={{ width: 140, height: 140, animationDuration: "3s" }}
            />
            <div
              className="absolute rounded-full bg-primary-500/10 animate-ping"
              style={{ width: 112, height: 112, animationDuration: "3s", animationDelay: "0.8s" }}
            />
            <Link
              href="/communities/coach"
              className="relative w-20 h-20 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex flex-col items-center justify-center shadow-lg hover:scale-105 transition-all"
            >
              <Mic size={22} className="text-white mb-0.5" />
              <span className="text-xs text-white/90 font-semibold">ابدأ</span>
            </Link>
          </div>
          <p className="text-xs text-gray-400 mb-4">التقرير يعكس أداء المعلمين بشكل جماعي</p>
          <div className="grid grid-cols-2 gap-2 w-full">
            {[
              { label: "تقرير المدرسة",  href: "/admin/school",   icon: BarChart2 },
              { label: "المعلمون",        href: "/teachers",        icon: Users     },
              { label: "المختبر",         href: "/communities/forum", icon: BookOpen },
              { label: "مكتبة الممارسات", href: "/library",          icon: Library  },
            ].map((item) => (
              <Link key={item.href} href={item.href} className="flex items-center gap-2 p-2.5 rounded-lg border border-gray-100 hover:border-primary-200 hover:bg-gray-50 transition-all">
                <item.icon size={15} className="text-primary-500" />
                <span className="text-xs font-medium text-gray-600">{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── MoE ─────────────────────────────────────────────── */
function MoEView() {
  const priorityTopics = [
    "الأولويات الاستراتيجية للتطوير المهني للمعلمين",
    "مستوى توظيف التقنية في التدريس عبر الإدارات",
    "فجوات الأداء بين المراحل الدراسية المختلفة",
    "أثر برامج التدريب على مؤشرات تحصيل الطلاب",
  ];

  return (
    <div className="space-y-5">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="إجمالي المعلمين"     value={moeStats.totalTeachers.toLocaleString("ar-SA")} change="12% نموًا"       icon={Users}     />
        <StatCard title="ساعات المختبر"       value={moeStats.totalHours.toLocaleString("ar-SA")}    unit="ساعة" change="38% هذا الشهر" icon={Clock} />
        <StatCard title="متوسط الأداء"        value={`${moeStats.avgPerformance}%`}                  change="تحسن 5 نقاط"    icon={TrendingUp} />
        <StatCard title="ممارسات في المكتبة"  value={moeStats.topPractices.toLocaleString("ar-SA")}  change="234 جديدة"      icon={Library}    />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Priority topics */}
        <div className="bg-white rounded-xl border border-gray-100 card-shadow p-5">
          <h2 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <AlertCircle size={16} className="text-amber-500" />
            مواضيع الأولوية الوطنية في المختبر
          </h2>
          <div className="space-y-2">
            {priorityTopics.map((topic, i) => (
              <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-gray-50 transition-colors">
                <span className="w-6 h-6 rounded-full bg-primary-100 text-primary-600 text-xs font-bold flex items-center justify-center flex-shrink-0">
                  {i + 1}
                </span>
                <span className="text-sm text-gray-700">{topic}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Lab waveform + quick links */}
        <div className="bg-white rounded-xl border border-gray-100 card-shadow p-5 flex flex-col items-center">
          <p className="text-sm text-gray-400 mb-4 font-medium">استشر مختبر الوزارة</p>
          <div className="relative flex items-center justify-center mb-4">
            <div
              className="absolute rounded-full bg-primary-500/5 animate-ping"
              style={{ width: 140, height: 140, animationDuration: "3s" }}
            />
            <div
              className="absolute rounded-full bg-primary-500/10 animate-ping"
              style={{ width: 112, height: 112, animationDuration: "3s", animationDelay: "0.8s" }}
            />
            <Link
              href="/communities/coach"
              className="relative w-20 h-20 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex flex-col items-center justify-center shadow-lg hover:scale-105 transition-all"
            >
              <Mic size={22} className="text-white mb-0.5" />
              <span className="text-xs text-white/90 font-semibold">ابدأ</span>
            </Link>
          </div>
          <p className="text-xs text-gray-400 mb-4">التقرير يعكس توجهات جميع الإدارات</p>
          <div className="grid grid-cols-2 gap-2 w-full">
            {[
              { label: "لوحة الوزارة",    href: "/admin/moe",        icon: BarChart2     },
              { label: "المعلمون",         href: "/teachers",         icon: Users         },
              { label: "المختبر",          href: "/communities/forum", icon: BookOpen     },
              { label: "مكتبة الممارسات", href: "/library",           icon: Library      },
            ].map((item) => (
              <Link key={item.href} href={item.href} className="flex items-center gap-2 p-2.5 rounded-lg border border-gray-100 hover:border-primary-200 hover:bg-gray-50 transition-all">
                <item.icon size={15} className="text-primary-500" />
                <span className="text-xs font-medium text-gray-600">{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
