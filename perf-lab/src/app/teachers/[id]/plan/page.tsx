import AppLayout from "@/components/layout/AppLayout";
import ProgressBar from "@/components/ui/ProgressBar";
import { teachers, experts } from "@/lib/mockData";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  TrendingUp,
  Bot,
  Star,
  Calendar,
  CheckCircle,
  ArrowLeft,
  Mic,
  Target,
  Lightbulb,
  Users,
  BookOpen,
  ClipboardList,
  MessageSquare,
  Clock,
  Award,
  AlertCircle,
  ChevronLeft,
} from "lucide-react";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function DevelopmentPlanPage({ params }: Props) {
  const { id } = await params;
  const teacher = teachers.find((t) => t.id === id);
  if (!teacher) notFound();

  const avgScore = teacher.performanceScore;

  // Map weaknesses to relevant expert IDs
  const weaknessExpertMap: Record<string, string[]> = {
    "التمايز التعليمي": ["e3", "e1"],
    "التواصل مع أولياء الأمور": ["e1", "e4"],
    "التقييم التكويني": ["e4", "e1"],
    "استخدام التقنية": ["e2", "e1"],
    "إدارة الوقت": ["e1", "e4"],
    "التعليم القائم على المشروع": ["e1", "e2"],
    "إدارة الفصل": ["e1"],
    "التوثيق والتخطيط": ["e4"],
    "التعلم النشط": ["e1"],
    "التخطيط الحديث": ["e1", "e2"],
  };

  const recommendedExpertIds = new Set<string>();
  teacher.weaknesses.forEach((w) => {
    (weaknessExpertMap[w.name] || ["e1"]).forEach((id) =>
      recommendedExpertIds.add(id)
    );
  });
  const recommendedExperts = experts.filter((e) =>
    recommendedExpertIds.has(e.id)
  );

  // AI coach session suggestions per weakness
  const aiSessions: { title: string; duration: string; icon: typeof Bot }[] = [
    {
      title: "استراتيجيات التمايز التعليمي لمادة " + teacher.subject,
      duration: "30 دقيقة",
      icon: Bot,
    },
    {
      title: "كيف أُقيّم فهم الطلاب أثناء الحصة",
      duration: "20 دقيقة",
      icon: Bot,
    },
    {
      title: "نماذج تواصل فعّال مع أولياء الأمور",
      duration: "25 دقيقة",
      icon: Bot,
    },
  ];

  const planPhases = [
    {
      period: "الشهر الأول",
      color: "bg-amber-50 border-amber-200",
      dot: "bg-amber-400",
      label: "تشخيص وتخطيط",
      tasks: [
        "رفع تسجيل حصة كاملة لتقييم AI",
        "جلسة مع المرشح لتحديد الأولويات",
        "تحديد 3 أهداف قابلة للقياس",
        "مراجعة موارد التمايز في المكتبة",
      ],
    },
    {
      period: "الشهران 2-3",
      color: "bg-blue-50 border-blue-200",
      dot: "bg-blue-400",
      label: "تجريب ومتابعة",
      tasks: [
        "تطبيق استراتيجية تمايز واحدة أسبوعيًا",
        "جلستان مع المرشد المختار",
        "3 جلسات مع مدرب AI المختبر",
        "توثيق الملاحظات بعد كل حصة",
      ],
    },
    {
      period: "نهاية الفصل",
      color: "bg-green-50 border-green-200",
      dot: "bg-green-400",
      label: "تقييم وانعكاس",
      tasks: [
        "رفع حصة للمقارنة مع بداية الخطة",
        "مراجعة درجات AI قبل وبعد",
        "تقييم ذاتي باستخدام أداة المختبر",
        "تحديث الخطة للفصل القادم",
      ],
    },
  ];

  const assessmentTools = [
    {
      title: "اختبار القياس التشخيصي",
      description: "30 سؤالًا تقيس 12 مهارة تدريسية بدقة عالية",
      badge: "جديد",
      badgeColor: "bg-green-100 text-green-700",
      icon: ClipboardList,
      href: "/communities/coach",
    },
    {
      title: "تسجيل الحصة وتحليل AI",
      description: "سجّل حصتك واحصل على تقرير مفصّل خلال دقائق",
      badge: "الأكثر استخدامًا",
      badgeColor: "bg-primary-100 text-primary-700",
      icon: Mic,
      href: "/teachers/" + id + "/upload",
    },
    {
      title: "التقييم الذاتي التأملي",
      description: "استبيان يساعدك على تحليل ممارساتك بموضوعية",
      badge: "مجاني",
      badgeColor: "bg-gray-100 text-gray-600",
      icon: BookOpen,
      href: "/communities/coach",
    },
  ];

  return (
    <AppLayout
      title="خطة التطوير المهني"
      subtitle={`${teacher.name} • ${teacher.subject} • ${teacher.school}`}
    >
      <div className="space-y-6">
        {/* ── Summary banner ── */}
        <div className="bg-gradient-to-l from-primary-600 to-primary-700 rounded-2xl p-6 text-white flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex-1 space-y-1">
            <h2 className="text-lg font-bold">خطتك المهنية المخصصة</h2>
            <p className="text-primary-100 text-sm leading-relaxed">
              بناءً على {teacher.uploads.filter((u) => u.status === "evaluated").length} تقييم و{teacher.aiCoachHours} ساعة مع مدرب AI،
              رصدنا مجالات تطوير محددة وأعددنا لك خطة عملية قابلة للتنفيذ خلال فصل دراسي واحد.
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <div className="text-center">
              <div className="text-3xl font-black">{avgScore}%</div>
              <div className="text-xs text-primary-200">الأداء الحالي</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-amber-300">
                {Math.min(avgScore + 10, 100)}%
              </div>
              <div className="text-xs text-primary-200">الهدف المقترح</div>
            </div>
          </div>
        </div>

        {/* ── Two-column grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Strengths & weaknesses + phases */}
          <div className="lg:col-span-2 space-y-5">
            {/* Performance analysis */}
            <div className="bg-white rounded-xl border border-gray-100 card-shadow p-5">
              <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <TrendingUp size={16} className="text-primary-500" />
                تحليل الأداء الحالي
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <p className="text-xs font-medium text-gray-500 mb-2 flex items-center gap-1">
                    <Star size={12} className="text-amber-400" />
                    نقاط القوة
                  </p>
                  <div className="space-y-2.5">
                    {teacher.strengths.map((s) => (
                      <ProgressBar key={s.name} label={s.name} value={s.score} />
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-500 mb-2 flex items-center gap-1">
                    <Target size={12} className="text-rose-400" />
                    مجالات التطوير ذات الأولوية
                  </p>
                  <div className="space-y-2.5">
                    {teacher.weaknesses.map((w) => (
                      <div key={w.name} className="space-y-1">
                        <ProgressBar label={w.name} value={w.score} />
                        <p className="text-xs text-rose-500 pr-1 flex items-center gap-1">
                          <AlertCircle size={10} />
                          فجوة {100 - w.score} نقطة عن الهدف
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 90-day plan */}
            <div className="bg-white rounded-xl border border-gray-100 card-shadow p-5">
              <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Calendar size={16} className="text-primary-500" />
                خطة العمل — الفصل الدراسي الحالي
              </h3>
              <div className="space-y-4">
                {planPhases.map((phase) => (
                  <div
                    key={phase.period}
                    className={`rounded-xl border p-4 ${phase.color}`}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${phase.dot} shrink-0`}
                      />
                      <span className="text-xs font-bold text-gray-600 uppercase tracking-wide">
                        {phase.period}
                      </span>
                      <span className="text-xs text-gray-500">
                        — {phase.label}
                      </span>
                    </div>
                    <ul className="space-y-1.5">
                      {phase.tasks.map((task) => (
                        <li key={task} className="flex items-start gap-2 text-sm text-gray-700">
                          <CheckCircle
                            size={13}
                            className="text-gray-400 shrink-0 mt-0.5"
                          />
                          {task}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Assessment tools */}
            <div className="bg-white rounded-xl border border-gray-100 card-shadow p-5">
              <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <ClipboardList size={16} className="text-primary-500" />
                أدوات القياس والتقييم المقترحة
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {assessmentTools.map((tool) => (
                  <Link
                    key={tool.title}
                    href={tool.href}
                    className="flex flex-col gap-2 p-4 rounded-xl border border-gray-100 hover:border-primary-300 hover:bg-primary-50 transition-all group"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <tool.icon
                        size={20}
                        className="text-primary-500 shrink-0"
                      />
                      <span
                        className={`text-xs font-medium px-2 py-0.5 rounded-full ${tool.badgeColor}`}
                      >
                        {tool.badge}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-gray-800 leading-snug">
                      {tool.title}
                    </p>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {tool.description}
                    </p>
                    <span className="text-xs text-primary-600 font-medium flex items-center gap-1 mt-auto">
                      ابدأ الآن
                      <ChevronLeft size={12} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: AI coach + Experts */}
          <div className="space-y-5">
            {/* AI Coach block */}
            <div className="bg-white rounded-xl border border-gray-100 card-shadow p-5">
              <h3 className="font-semibold text-gray-800 mb-1 flex items-center gap-2">
                <Bot size={16} className="text-primary-500" />
                مدرب AI المختبر
              </h3>
              <p className="text-xs text-gray-500 mb-4 leading-relaxed">
                جلسات صوتية فورية مخصصة لمجالات تطويرك. يحلل المدرب بياناتك ويقترح تمارين عملية.
              </p>
              <div className="space-y-2 mb-4">
                {aiSessions.map((session) => (
                  <div
                    key={session.title}
                    className="flex items-start gap-2.5 p-3 rounded-lg bg-gray-50 border border-gray-100"
                  >
                    <Lightbulb
                      size={14}
                      className="text-amber-500 shrink-0 mt-0.5"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-gray-800 leading-snug">
                        {session.title}
                      </p>
                      <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                        <Clock size={10} />
                        {session.duration}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/communities/coach"
                className="flex items-center justify-center gap-2 w-full py-2.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-xl transition-colors"
              >
                <Mic size={15} />
                ابدأ جلسة مع المدرب
              </Link>
            </div>

            {/* Recommended experts */}
            <div className="bg-white rounded-xl border border-gray-100 card-shadow p-5">
              <h3 className="font-semibold text-gray-800 mb-1 flex items-center gap-2">
                <Users size={16} className="text-primary-500" />
                مرشدون متخصصون مقترحون
              </h3>
              <p className="text-xs text-gray-500 mb-4 leading-relaxed">
                اخترناهم بناءً على مجالات تطويرك المحددة.
              </p>
              <div className="space-y-3">
                {recommendedExperts.map((expert) => (
                  <div
                    key={expert.id}
                    className="rounded-xl border border-gray-100 p-3.5 hover:border-primary-200 hover:bg-gray-50 transition-all"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                        style={{ backgroundColor: expert.avatarColor }}
                      >
                        {expert.avatarInitials}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-gray-800 leading-tight">
                          {expert.name}
                        </p>
                        <p className="text-xs text-primary-600">
                          {expert.specialization}
                        </p>
                      </div>
                      {expert.available ? (
                        <span className="mr-auto text-xs bg-green-50 text-green-600 border border-green-100 px-2 py-0.5 rounded-full shrink-0">
                          متاح
                        </span>
                      ) : (
                        <span className="mr-auto text-xs bg-gray-50 text-gray-400 border border-gray-100 px-2 py-0.5 rounded-full shrink-0">
                          مشغول
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed mb-2.5 line-clamp-2">
                      {expert.bio}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Star size={11} className="text-amber-400 fill-amber-400" />
                        <span className="font-medium">{expert.rating}</span>
                        <span className="text-gray-400">
                          ({expert.reviewCount} تقييم)
                        </span>
                      </div>
                      <Link
                        href="/communities/experts"
                        className="text-xs text-primary-600 font-semibold flex items-center gap-1 hover:underline"
                      >
                        تواصل معه
                        <ChevronLeft size={11} />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/communities/experts"
                className="flex items-center justify-center gap-1 mt-3 text-xs text-primary-600 font-medium hover:underline"
              >
                <Users size={12} />
                عرض جميع المرشدين
              </Link>
            </div>

            {/* Quick links */}
            <div className="bg-primary-50 rounded-xl border border-primary-100 p-4">
              <p className="text-xs font-semibold text-primary-800 mb-3 flex items-center gap-1">
                <Award size={13} />
                روابط سريعة
              </p>
              <div className="space-y-2">
                {[
                  { label: "مكتبة ممارسات التطوير المهني", href: "/library", icon: BookOpen },
                  { label: "تجارب معلمين ناجحين", href: "/communities/cases", icon: MessageSquare },
                  { label: "رفع عمل لتقييم AI", href: "/teachers/" + id + "/upload", icon: ArrowLeft },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center gap-2 text-xs text-primary-700 font-medium hover:text-primary-900 transition-colors"
                  >
                    <link.icon size={12} className="shrink-0" />
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
