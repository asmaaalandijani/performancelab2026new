"use client";
import { useState, useMemo } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { practices } from "@/lib/mockData";
import { getGradeBadge } from "@/lib/utils";
import FileTypeIcon from "@/components/ui/FileTypeIcon";
import { Search, ThumbsUp, Eye, Download, CheckCircle, Clock, Filter } from "lucide-react";

const categories = ["الكل", "استراتيجيات التدريس", "التقييم والاختبارات", "التقنية التعليمية", "التطوير المهني", "التخطيط للدروس", "أدوات التقييم"];
const grades = ["الكل", "ابتدائي", "متوسط", "ثانوي", "جميع المراحل"];

export default function LibraryPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("الكل");
  const [grade, setGrade] = useState("الكل");
  const [showPending, setShowPending] = useState(false);

  const filtered = useMemo(() => {
    return practices.filter((p) => {
      const matchSearch = p.title.includes(search) || p.description.includes(search) || p.author.includes(search);
      const matchCat = category === "الكل" || p.category === category;
      const matchGrade = grade === "الكل" || p.grade === grade;
      const matchStatus = showPending ? !p.approved : p.approved;
      return matchSearch && matchCat && matchGrade && matchStatus;
    });
  }, [search, category, grade, showPending]);

  const approved = practices.filter((p) => p.approved).length;
  const pending = practices.filter((p) => !p.approved).length;

  return (
    <AppLayout title="مكتبة الممارسات المثلى" subtitle="أفضل ممارسات المعلمين للاستفادة والتطبيق">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: "ممارسات معتمدة",    value: approved,                                                                               icon: CheckCircle },
          { label: "في انتظار المراجعة", value: pending,                                                                                icon: Clock       },
          { label: "إجمالي التنزيلات",   value: practices.reduce((s, p) => s + p.downloads, 0).toLocaleString("ar-SA"),               icon: Download    },
        ].map((item) => (
          <div key={item.label} className="bg-white rounded-xl border border-gray-100 card-shadow p-4 flex items-center gap-3">
            <item.icon size={20} className="text-primary-500 flex-shrink-0" />
            <div>
              <p className="text-lg font-bold text-gray-800">{item.value}</p>
              <p className="text-xs text-gray-500">{item.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-100 card-shadow p-4 mb-5">
        <div className="flex flex-wrap gap-3 items-center">
          <div className="relative flex-1 min-w-48">
            <Search size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ابحث في المكتبة..."
              className="w-full pr-9 pl-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-200"
            />
          </div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-200 text-gray-600 bg-white"
          >
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
          <select
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-200 text-gray-600 bg-white"
          >
            {grades.map((g) => <option key={g}>{g}</option>)}
          </select>
          <button
            onClick={() => setShowPending(!showPending)}
            className={`flex items-center gap-1.5 text-sm px-3 py-2 rounded-lg border transition-colors ${
              showPending ? "bg-amber-50 border-amber-200 text-amber-700" : "border-gray-200 text-gray-600 hover:border-gray-300"
            }`}
          >
            <Filter size={14} />
            {showPending ? "عرض المعتمدة" : "عرض قيد المراجعة"}
          </button>
        </div>
      </div>

      <p className="text-sm text-gray-500 mb-4">
        {filtered.length} ممارسة {showPending ? "قيد المراجعة" : "معتمدة"}
      </p>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-xl border border-gray-100 card-shadow hover:card-shadow-md hover:border-primary-200 transition-all flex flex-col"
          >
            <div className="p-5 flex-1">
              {/* Header */}
              <div className="flex items-start justify-between gap-2 mb-3">
                <FileTypeIcon type={p.fileType} size={22} />
                <div className="flex gap-1.5">
                  {p.approved ? (
                    <span className="flex items-center gap-1 text-xs text-green-600 bg-green-50 border border-green-100 px-2 py-0.5 rounded-full">
                      <CheckCircle size={10} />
                      معتمدة
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-xs text-amber-600 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-full">
                      <Clock size={10} />
                      مراجعة
                    </span>
                  )}
                  {p.submittedBy === "admin" && (
                    <span className="text-xs text-primary-600 bg-primary-50 border border-primary-100 px-2 py-0.5 rounded-full">
                      وزارة
                    </span>
                  )}
                </div>
              </div>

              <h3 className="font-semibold text-gray-800 leading-snug mb-2">{p.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed line-clamp-2 mb-3">{p.description}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-3">
                <span className={`text-xs px-2 py-0.5 rounded-full border ${getGradeBadge(p.grade)}`}>{p.grade}</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-gray-50 text-gray-600 border border-gray-200">{p.subject}</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-primary-50 text-primary-600 border border-primary-100">{p.category}</span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <span className="font-medium text-gray-600">{p.author}</span>
                <span className="text-gray-300">·</span>
                <span>{p.date}</span>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-5 py-3 border-t border-gray-50 text-xs text-gray-400">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1"><ThumbsUp size={12} />{p.likes}</span>
                <span className="flex items-center gap-1"><Eye size={12} />{p.views.toLocaleString("ar-SA")}</span>
                <span className="flex items-center gap-1"><Download size={12} />{p.downloads.toLocaleString("ar-SA")}</span>
              </div>
              <button className="flex items-center gap-1.5 text-primary-600 font-medium hover:text-primary-700 transition-colors">
                <Download size={13} />
                تنزيل
              </button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <Search size={40} className="mx-auto mb-3 opacity-30" />
          <p>لا توجد ممارسات مطابقة</p>
        </div>
      )}
    </AppLayout>
  );
}
