"use client";
import AppLayout from "@/components/layout/AppLayout";
import StatCard from "@/components/ui/StatCard";
import ExportMenu from "@/components/ui/ExportMenu";
import { schoolStats, aiConversations } from "@/lib/mockData";
import {
  Users,
  Clock,
  TrendingUp,
  MessageSquare,
  Brain,
  BarChart2,
  Flame,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  LineChart,
  Line,
  Legend,
} from "recharts";

const COLORS = ["#006241", "#339e7f", "#66bba3", "#1d4e89", "#f59e0b", "#ef4444"];

/* ── derived analytics ── */
const categoryMap = aiConversations.reduce<Record<string, { count: number; minutes: number; sentiment: number }>>((acc, c) => {
  const mins = parseInt(c.duration) || 0;
  if (!acc[c.category]) acc[c.category] = { count: 0, minutes: 0, sentiment: 0 };
  acc[c.category].count += 1;
  acc[c.category].minutes += mins;
  acc[c.category].sentiment += c.sentimentScore;
  return acc;
}, {});

const categoryData = Object.entries(categoryMap).map(([cat, v]) => ({
  category: cat,
  count: v.count,
  minutes: v.minutes,
  avgSentiment: Math.round(v.sentiment / v.count),
}));

const totalMinutes = categoryData.reduce((s, c) => s + c.minutes, 0);

const engagementData = categoryData.map((c) => ({
  subject: c.category.length > 10 ? c.category.slice(0, 10) + "…" : c.category,
  fullName: c.category,
  تفاعل: c.avgSentiment,
}));

const hoursPerSubject = schoolStats.topSubjects.map((s) => ({
  ...s,
  hours: Math.round((s.count / schoolStats.totalTeachers) * schoolStats.totalAIHours),
}));

function buildSchoolCsv() {
  const header = "المعلم,الموضوع,الفئة,المدة,مستوى التفاعل,التاريخ";
  const rows = aiConversations.map((c) =>
    `${c.teacherName},${c.topic},${c.category},${c.duration},${c.sentimentScore}%,${c.date}`
  );
  return [header, ...rows].join("\n");
}

export default function SchoolAdminPage() {
  return (
    <AppLayout
      title="لوحة تحكم المدرسة"
      subtitle="مدرسة الأميرة نورة • الفصل الدراسي الأول 1446هـ"
      headerAction={<ExportMenu filename="تقرير-المدرسة-1446" csvData={buildSchoolCsv} />}
    >
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard title="إجمالي المعلمين"     value={schoolStats.totalTeachers}         icon={Users}         change={`${schoolStats.activeTeachers} نشط`} />
        <StatCard title="متوسط الأداء"        value={`${schoolStats.avgPerformance}%`}  icon={TrendingUp}    change="3 نقاط تحسنًا" />
        <StatCard title="ساعات المختبر"       value={schoolStats.totalAIHours} unit="ساعة" icon={Clock}      change="هذا الفصل" />
        <StatCard title="موضوع نُوقش"         value={schoolStats.aiTopics.length}        icon={MessageSquare} change="هذا الأسبوع" />
      </div>

      {/* Row 1: Weekly activity + Topics by category */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Weekly activity */}
        <div className="bg-white rounded-xl border border-gray-100 card-shadow p-5">
          <h2 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <BarChart2 size={16} className="text-primary-500" />
            النشاط الأسبوعي (جلسات المختبر)
          </h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={schoolStats.weeklyActivity} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#9ca3af" }} />
              <YAxis tick={{ fontSize: 12, fill: "#9ca3af" }} />
              <Tooltip
                contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e7eb" }}
                formatter={(val) => [`${val} جلسة`, "الجلسات"]}
              />
              <Bar dataKey="sessions" fill="#006241" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Topics by category */}
        <div className="bg-white rounded-xl border border-gray-100 card-shadow p-5">
          <h2 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Brain size={16} className="text-primary-500" />
            المواضيع حسب الفئة
          </h2>
          <div dir="ltr">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={categoryData} layout="vertical" barSize={14} margin={{ left: 10, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: "#9ca3af" }} />
                <YAxis
                  dataKey="category"
                  type="category"
                  tick={{ fontSize: 10, fill: "#6b7280" }}
                  width={140}
                />
                <Tooltip
                  contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e7eb" }}
                  formatter={(val) => [`${val} جلسة`, "عدد الجلسات"]}
                />
                <Bar dataKey="count" radius={[0, 6, 6, 0]}>
                  {categoryData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 2: Minutes per category + Engagement radar + Hours per subject */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Minutes per category */}
        <div className="bg-white rounded-xl border border-gray-100 card-shadow p-5">
          <h2 className="font-semibold text-gray-800 mb-1 flex items-center gap-2">
            <Clock size={15} className="text-primary-500" />
            وقت الجلسات (دقيقة)
          </h2>
          <p className="text-xs text-gray-400 mb-4">إجمالي: {totalMinutes} دقيقة</p>
          <div className="space-y-3">
            {categoryData.map((c, i) => (
              <div key={c.category}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-600 truncate max-w-[140px]">{c.category}</span>
                  <span className="font-semibold text-gray-700">{c.minutes} د</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.round((c.minutes / totalMinutes) * 100)}%`,
                      backgroundColor: COLORS[i % COLORS.length],
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Engagement radar */}
        <div className="bg-white rounded-xl border border-gray-100 card-shadow p-5">
          <h2 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Flame size={15} className="text-amber-500" />
            مستوى التفاعل حسب الفئة
          </h2>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={engagementData} cx="50%" cy="50%" outerRadius={70}>
              <PolarGrid stroke="#f0f0f0" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: "#6b7280" }} />
              <Radar dataKey="تفاعل" stroke="#006241" fill="#006241" fillOpacity={0.2} strokeWidth={2} />
              <Tooltip
                contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e7eb" }}
                formatter={(val, _name, props) => [`${val}%`, props.payload.fullName]}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Hours per subject */}
        <div className="bg-white rounded-xl border border-gray-100 card-shadow p-5">
          <h2 className="font-semibold text-gray-800 mb-4">ساعات المختبر حسب المادة</h2>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={schoolStats.topSubjects}
                dataKey="count"
                nameKey="subject"
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={70}
                paddingAngle={3}
              >
                {schoolStats.topSubjects.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e7eb" }}
                formatter={(val, name) => [`${val} معلم`, name]}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-3 space-y-1.5">
            {schoolStats.topSubjects.map((item, i) => (
              <div key={item.subject} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-gray-600">{item.subject}</span>
                </div>
                <span className="font-medium text-gray-700">{item.count} معلم</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Topics table */}
      <div className="bg-white rounded-xl border border-gray-100 card-shadow">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800 flex items-center gap-2">
            <Brain size={16} className="text-primary-500" />
            المواضيع التي ناقشها المعلمون في المختبر
          </h2>
          <span className="text-xs text-gray-400">{aiConversations.length} جلسة في المختبر هذا الأسبوع</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 text-right">
                <th className="px-5 py-3 text-xs font-semibold text-gray-500">الموضوع</th>
                <th className="px-5 py-3 text-xs font-semibold text-gray-500">الفئة</th>
                <th className="px-5 py-3 text-xs font-semibold text-gray-500">المدة</th>
                <th className="px-5 py-3 text-xs font-semibold text-gray-500">مستوى التفاعل</th>
                <th className="px-5 py-3 text-xs font-semibold text-gray-500">التاريخ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {aiConversations.map((conv) => (
                <tr key={conv.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3.5">
                    <p className="text-sm text-gray-700 max-w-xs">{conv.topic}</p>
                    <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">{conv.summary}</p>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-xs bg-primary-50 text-primary-600 border border-primary-100 px-2 py-0.5 rounded-full">
                      {conv.category}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-gray-600">{conv.duration}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-gray-100 rounded-full h-1.5">
                        <div
                          className={`h-1.5 rounded-full ${conv.sentimentScore >= 80 ? "bg-green-400" : conv.sentimentScore >= 65 ? "bg-amber-400" : "bg-red-400"}`}
                          style={{ width: `${conv.sentimentScore}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-gray-600">{conv.sentimentScore}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-gray-500">{conv.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}
