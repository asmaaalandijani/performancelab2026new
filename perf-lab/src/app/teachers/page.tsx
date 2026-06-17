"use client";
import { useState, useMemo } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { teachers } from "@/lib/mockData";
import { getGradeBadge, getScoreColor } from "@/lib/utils";
import { useRole } from "@/contexts/RoleContext";
import { Search, Filter, SlidersHorizontal, Upload } from "lucide-react";
import Link from "next/link";

const grades = ["الكل", "ابتدائي", "متوسط", "ثانوي"];
const subjects = ["الكل", "الرياضيات", "اللغة العربية", "الأحياء", "الفيزياء", "التربية الإسلامية"];
const regions = ["الكل", "الرياض", "جدة", "الدمام", "مكة المكرمة", "المدينة المنورة"];

export default function TeachersPage() {
  const { role } = useRole();
  const [search, setSearch] = useState("");
  const [grade, setGrade] = useState("الكل");
  const [subject, setSubject] = useState("الكل");
  const [region, setRegion] = useState("الكل");
  const [sort, setSort] = useState<"performance" | "experience" | "name">("performance");

  const filtered = useMemo(() => {
    return teachers
      .filter((t) => {
        const matchSearch = t.name.includes(search) || t.school.includes(search) || t.subject.includes(search);
        const matchGrade = grade === "الكل" || t.grade === grade;
        const matchSubject = subject === "الكل" || t.subject === subject;
        const matchRegion = region === "الكل" || t.region === region;
        return matchSearch && matchGrade && matchSubject && matchRegion;
      })
      .sort((a, b) => {
        if (sort === "performance") return b.performanceScore - a.performanceScore;
        if (sort === "experience") return b.experience - a.experience;
        return a.name.localeCompare(b.name, "ar");
      });
  }, [search, grade, subject, region, sort]);

  return (
    <AppLayout title="المعلمون" subtitle={`${teachers.length} معلم مسجل في المنصة`}>
      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-100 card-shadow p-4 mb-6">
        <div className="flex flex-wrap gap-3 items-center">
          {/* Search */}
          <div className="relative flex-1 min-w-48">
            <Search size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ابحث بالاسم أو المدرسة أو المادة..."
              className="w-full pr-9 pl-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-400"
            />
          </div>

          {/* Grade filter */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <Filter size={14} className="text-gray-400" />
            {grades.map((g) => (
              <button
                key={g}
                onClick={() => setGrade(g)}
                className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-colors ${
                  grade === g
                    ? "bg-primary-500 text-white border-primary-500"
                    : "border-gray-200 text-gray-600 hover:border-primary-300"
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-200 text-gray-600 bg-white"
          >
            {subjects.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>

          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-200 text-gray-600 bg-white"
          >
            {regions.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>

          {/* Sort */}
          <div className="flex items-center gap-1.5 mr-auto">
            <SlidersHorizontal size={14} className="text-gray-400" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-200 text-gray-600 bg-white"
            >
              <option value="performance">ترتيب: الأداء</option>
              <option value="experience">ترتيب: الخبرة</option>
              <option value="name">ترتيب: الاسم</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results count */}
      <p className="text-sm text-gray-500 mb-4">
        تم العثور على <span className="font-semibold text-gray-700">{filtered.length}</span> معلم
      </p>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((t) => (
          <Link
            key={t.id}
            href={`/teachers/${t.id}`}
            className="bg-white rounded-xl border border-gray-100 card-shadow hover:card-shadow-md hover:border-primary-200 transition-all p-5 flex flex-col gap-4"
          >
            {/* Header */}
            <div className="flex items-start gap-3">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0"
                style={{ backgroundColor: t.avatarColor }}
              >
                {t.avatarInitials}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-800 truncate">{t.name}</p>
                {role !== "school" && (
                  <p className="text-xs text-gray-400 truncate">{t.school}</p>
                )}
                <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                  <span className={`text-xs px-2 py-0.5 rounded-full border ${getGradeBadge(t.grade)}`}>
                    {t.grade}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full border bg-gray-50 text-gray-600 border-gray-200">
                    {t.subject}
                  </span>
                </div>
              </div>
            </div>

            {/* Performance score */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-xs text-gray-500">مستوى الأداء</span>
                <span className={`text-sm font-bold ${getScoreColor(t.performanceScore)}`}>
                  {t.performanceScore}%
                </span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    t.performanceScore >= 85
                      ? "bg-primary-500"
                      : t.performanceScore >= 70
                      ? "bg-amber-400"
                      : "bg-red-400"
                  }`}
                  style={{ width: `${t.performanceScore}%` }}
                />
              </div>
            </div>

            {/* Top strength */}
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span className="w-2 h-2 rounded-full bg-green-400 flex-shrink-0" />
              <span>أبرز نقطة قوة: <span className="text-gray-700 font-medium">{t.strengths[0]?.name}</span></span>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-2 border-t border-gray-50 text-xs text-gray-400">
              <span>{t.experience} سنوات خبرة</span>
              <div className="flex items-center gap-1.5">
                <span>{t.region}</span>
                {t.uploads.length > 0 && (
                  <span className="flex items-center gap-0.5 text-primary-500">
                    <Upload size={11} />
                    {t.uploads.length}
                  </span>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <Search size={40} className="mx-auto mb-3 opacity-40" />
          <p className="text-lg font-medium">لا توجد نتائج</p>
          <p className="text-sm mt-1">جرب تعديل معايير البحث</p>
        </div>
      )}
    </AppLayout>
  );
}
