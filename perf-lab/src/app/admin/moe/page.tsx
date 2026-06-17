"use client";
import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import StatCard from "@/components/ui/StatCard";
import ExportMenu from "@/components/ui/ExportMenu";
import { moeStats } from "@/lib/mockData";
import { Users, School, Clock, TrendingUp, Globe, BookOpen, Filter, Flame } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";

const COLORS = ["#006241", "#339e7f", "#1d4e89", "#f59e0b", "#8b5cf6", "#ef4444"];

const educationAdmins = ["الكل", "الرياض", "جدة", "الدمام", "مكة المكرمة", "المدينة المنورة"];
const specializations = ["الكل", "الرياضيات", "اللغة العربية", "العلوم", "التاريخ", "التقنية"];
const genders = ["الكل", "معلمات", "معلمون"];

/* ── mock national topic categories ── */
const nationalTopics = [
  { category: "استراتيجيات التدريس",  sessions: 18420, hours: 7368,  avgEngagement: 84 },
  { category: "التقنية التعليمية",    sessions: 14200, hours: 5680,  avgEngagement: 88 },
  { category: "التحفيز والدافعية",    sessions: 12800, hours: 5120,  avgEngagement: 76 },
  { category: "التقييم والقياس",      sessions: 10600, hours: 4240,  avgEngagement: 81 },
  { category: "التمايز التعليمي",     sessions: 9400,  hours: 3760,  avgEngagement: 79 },
  { category: "الرفاهية المهنية",     sessions: 7200,  hours: 2880,  avgEngagement: 72 },
];

const hoursGrowthByCategory = [
  { month: "سبتمبر", استراتيجيات: 1200, تقنية: 900, تحفيز: 800 },
  { month: "أكتوبر", استراتيجيات: 2400, تقنية: 1800, تحفيز: 1400 },
  { month: "نوفمبر", استراتيجيات: 3760, تقنية: 2980, تحفيز: 2100 },
];

function buildMoeCsv() {
  const header = "المنطقة,المدارس,المعلمون,ساعات النقاش,ساعة/معلم";
  const rows = moeStats.regionBreakdown.map((r) =>
    `${r.region},${r.schools},${r.teachers},${r.hours},${(r.hours / r.teachers).toFixed(1)}`
  );
  return [header, ...rows].join("\n");
}

export default function MoEDashboardPage() {
  const [activeAdmin, setActiveAdmin] = useState("الكل");
  const [activeSpec, setActiveSpec] = useState("الكل");
  const [activeGender, setActiveGender] = useState("الكل");

  const filteredRegions = moeStats.regionBreakdown.filter((r) => {
    if (activeAdmin !== "الكل" && !r.region.includes(activeAdmin)) return false;
    return true;
  });

  const filteredTotal = filteredRegions.reduce((s, r) => s + r.teachers, 0);
  const filteredHours = filteredRegions.reduce((s, r) => s + r.hours, 0);

  return (
    <AppLayout
      title="لوحة تحكم وزارة التعليم"
      subtitle="الإحصائيات الوطنية • الفصل الدراسي الأول 1446هـ"
      headerAction={<ExportMenu filename="تقرير-الوزارة-1446" csvData={buildMoeCsv} />}
    >
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
        <StatCard title="المدارس المشاركة"    value={moeStats.totalSchools.toLocaleString("ar-SA")}   icon={School}    change="87% من المدارس"   />
        <StatCard title="المعلمون المسجلون"  value={moeStats.totalTeachers.toLocaleString("ar-SA")}  icon={Users}     change="نموًا 12%"         />
        <StatCard title="ساعات المختبر"      value={moeStats.totalHours.toLocaleString("ar-SA")} unit="ساعة" icon={Clock} change="38% هذا الشهر" />
        <StatCard title="متوسط الأداء"       value={`${moeStats.avgPerformance}%`}                  icon={TrendingUp} change="تحسن 5 نقاط"      />
        <StatCard title="الممارسات المنشورة" value={moeStats.topPractices.toLocaleString("ar-SA")}  icon={BookOpen}  change="234 جديدة"          />
        <StatCard title="المدربون النشطون"   value={moeStats.activeCoaches}                          icon={Globe}     change="78% متاحون"         />
      </div>

      {/* Row 1: Monthly growth + Topics by category */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Monthly growth area */}
        <div className="bg-white rounded-xl border border-gray-100 card-shadow p-5">
          <h2 className="font-semibold text-gray-800 mb-4">النمو الشهري (المستخدمون والساعات)</h2>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={moeStats.monthlyGrowth}>
              <defs>
                <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#006241" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#006241" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1d4e89" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#1d4e89" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9ca3af" }} />
              <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e7eb" }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="users" stroke="#006241" strokeWidth={2} fill="url(#colorUsers)" name="المستخدمون" />
              <Area type="monotone" dataKey="hours" stroke="#1d4e89" strokeWidth={2} fill="url(#colorHours)" name="الساعات" strokeDasharray="5 5" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* National topics bar */}
        <div className="bg-white rounded-xl border border-gray-100 card-shadow p-5">
          <h2 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Flame size={15} className="text-amber-500" />
            أكثر المواضيع نقاشاً على المستوى الوطني
          </h2>
          <div dir="ltr">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={nationalTopics} layout="vertical" barSize={14} margin={{ left: 10, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 10, fill: "#9ca3af" }} />
                <YAxis
                  dataKey="category"
                  type="category"
                  tick={{ fontSize: 10, fill: "#6b7280" }}
                  width={140}
                />
                <Tooltip
                  contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e7eb" }}
                  formatter={(val) => [`${Number(val).toLocaleString("ar-SA")} جلسة`, "الجلسات"]}
                />
                <Bar dataKey="sessions" radius={[0, 6, 6, 0]}>
                  {nationalTopics.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 2: Hours by topic category trend + topic hours distribution + region hours */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Hours by topic over months */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 card-shadow p-5">
          <h2 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Clock size={15} className="text-primary-500" />
            تطور ساعات المختبر حسب الفئة (شهرياً)
          </h2>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={hoursGrowthByCategory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9ca3af" }} />
              <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e7eb" }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="استراتيجيات" stroke="#006241" strokeWidth={2.5} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="تقنية" stroke="#1d4e89" strokeWidth={2.5} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="تحفيز" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Hours per topic donut */}
        <div className="bg-white rounded-xl border border-gray-100 card-shadow p-5">
          <h2 className="font-semibold text-gray-800 mb-3">توزيع ساعات المختبر</h2>
          <ResponsiveContainer width="100%" height={150}>
            <PieChart>
              <Pie
                data={nationalTopics}
                dataKey="hours"
                nameKey="category"
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={65}
                paddingAngle={3}
              >
                {nationalTopics.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ fontSize: 11, borderRadius: 8, border: "1px solid #e5e7eb" }}
                formatter={(val) => [`${Number(val).toLocaleString("ar-SA")} ساعة`, ""]}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 space-y-1">
            {nationalTopics.map((item, i) => (
              <div key={item.category} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-gray-600 truncate">{item.category}</span>
                </div>
                <span className="font-medium text-gray-700 flex-shrink-0 mr-1">{item.avgEngagement}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 3: Regional table with filters */}
      <div className="bg-white rounded-xl border border-gray-100 card-shadow">
        <div className="px-6 py-4 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-800">تفاصيل الأداء حسب المنطقة</h2>
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <Filter size={12} />
              {filteredTotal.toLocaleString("ar-SA")} معلم • {filteredHours.toLocaleString("ar-SA")} ساعة
            </div>
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <p className="text-xs font-medium text-gray-500 mb-1.5">إدارة التعليم</p>
              <select
                value={activeAdmin}
                onChange={(e) => setActiveAdmin(e.target.value)}
                className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-200 bg-white text-gray-700"
              >
                {educationAdmins.map((a) => <option key={a}>{a}</option>)}
              </select>
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500 mb-1.5">التخصص</p>
              <select
                value={activeSpec}
                onChange={(e) => setActiveSpec(e.target.value)}
                className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-200 bg-white text-gray-700"
              >
                {specializations.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500 mb-1.5">الجنس</p>
              <select
                value={activeGender}
                onChange={(e) => setActiveGender(e.target.value)}
                className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-200 bg-white text-gray-700"
              >
                {genders.map((g) => <option key={g}>{g}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 text-right">
                <th className="px-5 py-3 text-xs font-semibold text-gray-500">المنطقة</th>
                <th className="px-5 py-3 text-xs font-semibold text-gray-500">المدارس</th>
                <th className="px-5 py-3 text-xs font-semibold text-gray-500">المعلمون</th>
                <th className="px-5 py-3 text-xs font-semibold text-gray-500">ساعات المختبر</th>
                <th className="px-5 py-3 text-xs font-semibold text-gray-500">ساعة/معلم</th>
                <th className="px-5 py-3 text-xs font-semibold text-gray-500">نسبة المشاركة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredRegions.map((region) => {
                const hoursPerTeacher = (region.hours / region.teachers).toFixed(1);
                const participation = Math.round((region.hours / moeStats.totalHours) * 100);
                return (
                  <tr key={region.region} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3.5">
                      <span className="font-medium text-gray-800">{region.region}</span>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-gray-600">{region.schools.toLocaleString("ar-SA")}</td>
                    <td className="px-5 py-3.5 text-sm text-gray-600">{region.teachers.toLocaleString("ar-SA")}</td>
                    <td className="px-5 py-3.5 text-sm font-semibold text-gray-800">{region.hours.toLocaleString("ar-SA")}</td>
                    <td className="px-5 py-3.5 text-sm text-gray-600">{hoursPerTeacher}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-gray-100 rounded-full h-1.5">
                          <div className="h-1.5 rounded-full bg-primary-500" style={{ width: `${participation * 3}%` }} />
                        </div>
                        <span className="text-xs text-gray-600 font-medium">{participation}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="bg-primary-50 font-semibold">
                <td className="px-5 py-3 text-sm text-primary-700">الإجمالي</td>
                <td className="px-5 py-3 text-sm text-primary-700">{moeStats.totalSchools.toLocaleString("ar-SA")}</td>
                <td className="px-5 py-3 text-sm text-primary-700">{filteredTotal.toLocaleString("ar-SA")}</td>
                <td className="px-5 py-3 text-sm text-primary-700">{filteredHours.toLocaleString("ar-SA")}</td>
                <td className="px-5 py-3 text-sm text-primary-700">
                  {filteredTotal > 0 ? (filteredHours / filteredTotal).toFixed(1) : "—"}
                </td>
                <td className="px-5 py-3 text-sm text-primary-700">100%</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}
