"use client";
import AppLayout from "@/components/layout/AppLayout";
import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle,
  Clock,
  Lock,
  Star,
  TrendingUp,
  Brain,
  BookOpen,
  Users,
  Lightbulb,
  BarChart2,
  Award,
  ChevronLeft,
  Play,
  RotateCcw,
  Target,
} from "lucide-react";

/* ── Types ── */
interface Test {
  id: string;
  title: string;
  description: string;
  category: string;
  questions: number;
  duration: string;
  level: "أساسي" | "متوسط" | "متقدم";
  status: "available" | "completed" | "locked";
  score?: number;
  completedDate?: string;
  tags: string[];
  icon: typeof Brain;
  color: string;
}

/* ── Mock data ── */
const tests: Test[] = [
  {
    id: "t1",
    title: "مهارات التخطيط للدرس",
    description: "قياس قدرتك على بناء خطط دروس محكمة وفق نموذج ADDIE وإطار UbD.",
    category: "التخطيط التعليمي",
    questions: 20,
    duration: "25 دقيقة",
    level: "أساسي",
    status: "completed",
    score: 88,
    completedDate: "2024-11-10",
    tags: ["تخطيط", "أهداف", "نتائج تعلم"],
    icon: BookOpen,
    color: "bg-primary-50 border-primary-200 text-primary-600",
  },
  {
    id: "t2",
    title: "التقييم التكويني الفعّال",
    description: "هل تستخدم أدوات التقييم اللحظي بكفاءة؟ اكتشف مستواك في استراتيجيات التغذية الراجعة.",
    category: "التقييم والقياس",
    questions: 18,
    duration: "20 دقيقة",
    level: "متوسط",
    status: "completed",
    score: 74,
    completedDate: "2024-10-28",
    tags: ["تغذية راجعة", "تقييم فوري", "تعديل التدريس"],
    icon: Target,
    color: "bg-primary-50 border-primary-200 text-primary-600",
  },
  {
    id: "t3",
    title: "استراتيجيات التمايز التعليمي",
    description: "قياس مدى تكييفك للمحتوى والعملية والنواتج لتلبية احتياجات مختلف المتعلمين.",
    category: "التمايز والشمول",
    questions: 24,
    duration: "30 دقيقة",
    level: "متقدم",
    status: "available",
    tags: ["تمايز", "تعلم شخصي", "احتياجات خاصة"],
    icon: Users,
    color: "bg-primary-50 border-primary-200 text-primary-600",
  },
  {
    id: "t4",
    title: "توظيف التقنية في التدريس",
    description: "اختبر معرفتك بأدوات التقنية التعليمية الحديثة وكيفية دمجها بفاعلية في الحصة.",
    category: "التقنية التعليمية",
    questions: 22,
    duration: "28 دقيقة",
    level: "متوسط",
    status: "available",
    tags: ["ذكاء اصطناعي", "أدوات رقمية", "ISTE"],
    icon: Brain,
    color: "bg-primary-50 border-primary-200 text-primary-600",
  },
  {
    id: "t5",
    title: "إدارة الفصل الدراسي",
    description: "قياس استراتيجياتك في بناء بيئة تعلم إيجابية آمنة ومنتجة.",
    category: "إدارة الفصل",
    questions: 16,
    duration: "18 دقيقة",
    level: "أساسي",
    status: "available",
    tags: ["سلوك", "بيئة تعلم", "قوانين الفصل"],
    icon: Lightbulb,
    color: "bg-primary-50 border-primary-200 text-primary-600",
  },
  {
    id: "t6",
    title: "التفكير الناقد والإبداعي",
    description: "هل تُصمّم أنشطة تُنمّي مهارات التفكير العليا؟ اكتشف مستوى بلوم لديك.",
    category: "مهارات التفكير",
    questions: 26,
    duration: "35 دقيقة",
    level: "متقدم",
    status: "locked",
    tags: ["بلوم", "تفكير عالي", "إبداع"],
    icon: TrendingUp,
    color: "bg-primary-50 border-primary-200 text-primary-600",
  },
];

const categories = [
  "الكل",
  "التخطيط التعليمي",
  "التقييم والقياس",
  "التمايز والشمول",
  "التقنية التعليمية",
  "إدارة الفصل",
  "مهارات التفكير",
];

/* ── Level badge ── */
function LevelBadge({ level }: { level: Test["level"] }) {
  const map: Record<Test["level"], string> = {
    أساسي: "bg-primary-100 text-primary-700",
    متوسط: "bg-primary-100 text-primary-700",
    متقدم: "bg-primary-100 text-primary-700",
  };
  return (
    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${map[level]}`}>
      {level}
    </span>
  );
}

/* ── Score ring ── */
function ScoreRing({ score }: { score: number }) {
  const r = 20;
  const circ = 2 * Math.PI * r;
  const offset = circ - (circ * score) / 100;
  const color = score >= 85 ? "#006241" : score >= 70 ? "#2d8c5e" : "#5aab83";
  return (
    <svg width={52} height={52} viewBox="0 0 52 52" className="-rotate-90">
      <circle cx="26" cy="26" r={r} fill="none" stroke="#f0faf5" strokeWidth="5" />
      <circle
        cx="26"
        cy="26"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="5"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        strokeLinecap="round"
      />
      <text
        x="26"
        y="26"
        textAnchor="middle"
        dominantBaseline="middle"
        className="rotate-90"
        style={{
          transform: "rotate(90deg)",
          transformOrigin: "26px 26px",
          fontSize: 11,
          fontWeight: 700,
          fill: color,
        }}
      >
        {score}%
      </text>
    </svg>
  );
}

/* ── Main page ── */
export default function AssessmentPage() {
  const [activeCategory, setActiveCategory] = useState("الكل");

  const completed = tests.filter((t) => t.status === "completed");
  const avgScore = completed.length
    ? Math.round(completed.reduce((s, t) => s + (t.score ?? 0), 0) / completed.length)
    : 0;

  const filtered =
    activeCategory === "الكل"
      ? tests
      : tests.filter((t) => t.category === activeCategory);

  return (
    <AppLayout title="اختبارات القياس" subtitle="قِس مهاراتك التدريسية واكتشف فجوات الأداء">
      <div className="space-y-6">
        {/* ── Summary stats ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "اختبارات متاحة", value: tests.filter((t) => t.status !== "locked").length, icon: CheckCircle, color: "text-primary-600" },
            { label: "اختبارات مكتملة", value: completed.length, icon: Award, color: "text-primary-600" },
            { label: "متوسط نتائجك", value: avgScore ? `${avgScore}%` : "—", icon: BarChart2, color: "text-primary-600" },
            { label: "اختبارات قادمة", value: tests.filter((t) => t.status === "locked").length, icon: Lock, color: "text-primary-600" },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl border border-gray-100 card-shadow p-4 flex items-center gap-3">
              <s.icon size={22} className={s.color} />
              <div>
                <p className="text-xl font-black text-gray-900">{s.value}</p>
                <p className="text-xs text-gray-500">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Progress bar overall ── */}
        {completed.length > 0 && (
          <div className="bg-gradient-to-l from-primary-600 to-primary-700 rounded-2xl p-5 text-white flex flex-col md:flex-row md:items-center gap-4">
            <div className="flex-1">
              <h2 className="font-bold mb-1">تقدمك حتى الآن</h2>
              <p className="text-primary-100 text-sm">
                أكملت {completed.length} من {tests.length} اختبارات. استمر لاكتشاف مجالات إضافية تحتاج تطويرًا.
              </p>
              <div className="mt-3 bg-primary-800/40 rounded-full h-2.5 overflow-hidden">
                <div
                  className="h-full bg-white rounded-full transition-all duration-700"
                  style={{ width: `${(completed.length / tests.length) * 100}%` }}
                />
              </div>
            </div>
            <div className="shrink-0 flex gap-3">
              {completed.map((t) => (
                <div key={t.id} className="text-center">
                  <ScoreRing score={t.score!} />
                  <p className="text-xs text-primary-200 mt-1 max-w-[52px] leading-tight text-center">
                    {t.title.split(" ").slice(0, 2).join(" ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Category filter ── */}
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 text-xs font-medium px-3.5 py-1.5 rounded-full border transition-all ${
                activeCategory === cat
                  ? "bg-primary-600 text-white border-primary-600"
                  : "bg-white text-gray-600 border-gray-200 hover:border-primary-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ── Tests grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((test) => (
            <TestCard key={test.id} test={test} />
          ))}
        </div>

        {/* ── Bottom CTA ── */}
        <div className="bg-primary-50 rounded-xl border border-primary-100 p-5 flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex-1">
            <h3 className="font-semibold text-primary-900 mb-1 flex items-center gap-2">
              <Star size={15} className="text-amber-400 fill-amber-400" />
              هل تريد تقييمًا أشمل؟
            </h3>
            <p className="text-sm text-primary-700">
              سجّل إحدى حصصك وسيحلل مدرب AI أداءك الفعلي بدلًا من الأسئلة النظرية — تقرير مفصّل خلال دقائق.
            </p>
          </div>
          <Link
            href="/teachers/t1/upload"
            className="shrink-0 flex items-center gap-2 px-5 py-2.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-xl transition-colors"
          >
            سجّل حصتك
            <ChevronLeft size={14} />
          </Link>
        </div>
      </div>
    </AppLayout>
  );
}

/* ── Test card ── */
function TestCard({ test }: { test: Test }) {
  const isLocked = test.status === "locked";
  const isDone = test.status === "completed";

  return (
    <div
      className={`bg-white rounded-xl border card-shadow flex flex-col transition-all duration-200 ${
        isLocked ? "opacity-60" : "hover:border-primary-300 hover:shadow-md"
      } ${isDone ? "border-green-200" : "border-gray-100"}`}
    >
      {/* Top color strip */}
      <div className={`rounded-t-xl px-4 pt-4 pb-3 flex items-start gap-3 border-b ${test.color.split(" ").slice(0, 2).join(" ")} border-opacity-50`}>
        <div className={`p-2 rounded-lg ${test.color.split(" ").slice(0, 2).join(" ")}`}>
          <test.icon size={18} className={test.color.split(" ")[2]} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <LevelBadge level={test.level} />
            {isDone && (
              <span className="text-xs bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full flex items-center gap-1">
                <CheckCircle size={10} />
                مكتمل
              </span>
            )}
            {isLocked && (
              <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full flex items-center gap-1">
                <Lock size={10} />
                قريبًا
              </span>
            )}
          </div>
          <h3 className="text-sm font-bold text-gray-900 mt-1 leading-snug">
            {test.title}
          </h3>
        </div>
        {isDone && <ScoreRing score={test.score!} />}
      </div>

      {/* Body */}
      <div className="p-4 flex-1 flex flex-col gap-3">
        <p className="text-xs text-gray-500 leading-relaxed">{test.description}</p>

        {/* Meta */}
        <div className="flex gap-3 text-xs text-gray-400">
          <span className="flex items-center gap-1">
            <BookOpen size={11} />
            {test.questions} سؤال
          </span>
          <span className="flex items-center gap-1">
            <Clock size={11} />
            {test.duration}
          </span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {test.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs bg-gray-50 border border-gray-100 text-gray-500 px-2 py-0.5 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {isDone && test.completedDate && (
          <p className="text-xs text-gray-400 flex items-center gap-1">
            <CheckCircle size={11} className="text-green-500" />
            أُكمل بتاريخ {new Date(test.completedDate).toLocaleDateString("ar-SA")}
          </p>
        )}

        {/* CTA */}
        <div className="mt-auto pt-1">
          {isLocked ? (
            <div className="flex items-center justify-center gap-2 py-2 rounded-xl bg-gray-50 border border-gray-100 text-xs text-gray-400 font-medium">
              <Lock size={12} />
              متاح قريبًا
            </div>
          ) : isDone ? (
            <button className="flex items-center justify-center gap-2 w-full py-2 rounded-xl border border-gray-200 text-xs text-gray-600 font-medium hover:border-primary-300 hover:text-primary-600 transition-colors">
              <RotateCcw size={12} />
              إعادة الاختبار
            </button>
          ) : (
            <button className="flex items-center justify-center gap-2 w-full py-2 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold transition-colors">
              <Play size={12} />
              ابدأ الاختبار
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
