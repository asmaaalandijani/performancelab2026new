import AppLayout from "@/components/layout/AppLayout";
import ProgressBar from "@/components/ui/ProgressBar";
import Badge from "@/components/ui/Badge";
import FileTypeIcon from "@/components/ui/FileTypeIcon";
import { teachers } from "@/lib/mockData";
import { getGradeBadge, getScoreBg } from "@/lib/utils";
import {
  MapPin,
  GraduationCap,
  Mail,
  Phone,
  Calendar,
  Upload,
  Brain,
  CheckCircle,
  Clock,
  Star,
  Award,
  MessageSquare,
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function TeacherDetailPage({ params }: Props) {
  const { id } = await params;
  const teacher = teachers.find((t) => t.id === id);
  if (!teacher) notFound();

  const evaluatedUploads = teacher.uploads.filter((u) => u.status === "evaluated");
  const avgAiScore =
    evaluatedUploads.length > 0
      ? Math.round(evaluatedUploads.reduce((s, u) => s + u.aiScore, 0) / evaluatedUploads.length)
      : 0;

  return (
    <AppLayout
      title={teacher.name}
      subtitle={`${teacher.school} • ${teacher.subject} • ${teacher.grade}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="space-y-4">
          {/* Profile card */}
          <div className="bg-white rounded-xl border border-gray-100 card-shadow p-6 flex flex-col items-center text-center">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-3"
              style={{ backgroundColor: teacher.avatarColor }}
            >
              {teacher.avatarInitials}
            </div>
            <h2 className="text-lg font-bold text-gray-900">{teacher.name}</h2>
            <p className="text-sm text-gray-500 mt-0.5">{teacher.school}</p>
            <div className="flex flex-wrap gap-1.5 justify-center mt-2">
              <span className={`text-xs px-2.5 py-0.5 rounded-full border ${getGradeBadge(teacher.grade)}`}>
                {teacher.grade}
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full border bg-gray-50 text-gray-600 border-gray-200">
                {teacher.subject}
              </span>
            </div>

            {/* Performance ring */}
            <div className="mt-4 relative w-24 h-24">
              <svg viewBox="0 0 100 100" className="w-24 h-24 -rotate-90">
                <circle cx="50" cy="50" r="40" fill="none" stroke="#f0faf5" strokeWidth="10" />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#006241"
                  strokeWidth="10"
                  strokeDasharray="251.2"
                  strokeDashoffset={251.2 - (251.2 * teacher.performanceScore) / 100}
                  strokeLinecap="round"
                  className="perf-ring"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-bold text-gray-800">{teacher.performanceScore}</span>
                <span className="text-xs text-gray-500">الأداء</span>
              </div>
            </div>

            <div className="w-full mt-4 space-y-2 text-sm text-gray-600 border-t border-gray-50 pt-4">
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-gray-400 flex-shrink-0" />
                <span>{teacher.region}</span>
              </div>
              <div className="flex items-center gap-2">
                <GraduationCap size={14} className="text-gray-400 flex-shrink-0" />
                <span>{teacher.experience} سنوات خبرة</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-gray-400 flex-shrink-0" />
                <span className="truncate text-xs">{teacher.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={14} className="text-gray-400 flex-shrink-0" />
                <span>التحق {teacher.joinDate.split("-")[0]}</span>
              </div>
            </div>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "الحصص",    value: teacher.totalSessions,  icon: Calendar    },
              { label: "ساعات AI", value: teacher.aiCoachHours,    icon: MessageSquare },
              { label: "تقييم AI", value: avgAiScore || "—",       icon: Star        },
            ].map((item) => (
              <div key={item.label} className="bg-white rounded-xl border border-gray-100 p-3 text-center card-shadow">
                <item.icon size={18} className="text-primary-500 mx-auto mb-1.5" />
                <p className="text-lg font-bold text-gray-800">{item.value}</p>
                <p className="text-xs text-gray-500">{item.label}</p>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="bg-white rounded-xl border border-gray-100 card-shadow p-5">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <Award size={16} className="text-primary-500" />
              الشهادات والمؤهلات
            </h3>
            <div className="space-y-2">
              {teacher.certifications.map((cert) => (
                <div key={cert} className="flex items-start gap-2">
                  <CheckCircle size={13} className="text-primary-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="lg:col-span-2 space-y-5">
          {/* Bio */}
          <div className="bg-white rounded-xl border border-gray-100 card-shadow p-5">
            <h3 className="font-semibold text-gray-800 mb-2">نبذة مهنية</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{teacher.bio}</p>
          </div>

          {/* Strengths & Weaknesses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-gray-100 card-shadow p-5">
              <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                نقاط القوة
              </h3>
              <div className="space-y-3">
                {teacher.strengths.map((s) => (
                  <ProgressBar
                    key={s.name}
                    value={s.score}
                    label={s.name}
                    colorOverride="bg-primary-500"
                  />
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 card-shadow p-5">
              <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                مجالات التطوير
              </h3>
              {teacher.weaknesses.length > 0 ? (
                <div className="space-y-3">
                  {teacher.weaknesses.map((w) => (
                    <ProgressBar
                      key={w.name}
                      value={w.score}
                      label={w.name}
                      colorOverride="bg-amber-400"
                    />
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-400 text-center py-4">لا توجد مجالات مسجلة للتطوير</p>
              )}
            </div>
          </div>

          {/* Uploads */}
          <div className="bg-white rounded-xl border border-gray-100 card-shadow">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                <Upload size={16} className="text-primary-500" />
                الأعمال المرفوعة وتقييم الذكاء الاصطناعي
              </h3>
              <Link
                href={`/teachers/${teacher.id}/upload`}
                className="bg-primary-500 text-white text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-primary-600 transition-colors"
              >
                + رفع عمل جديد
              </Link>
            </div>

            {teacher.uploads.length === 0 ? (
              <div className="text-center py-10 text-gray-400">
                <Upload size={36} className="mx-auto mb-2 opacity-30" />
                <p className="text-sm">لم يتم رفع أي أعمال بعد</p>
                <Link
                  href={`/teachers/${teacher.id}/upload`}
                  className="mt-3 inline-block text-sm text-primary-600 font-medium hover:underline"
                >
                  ارفع أول عمل الآن
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-gray-50">
                {teacher.uploads.map((upload) => (
                  <div key={upload.id} className="p-5 flex gap-4 items-start">
                    <FileTypeIcon type={upload.type} size={22} className="mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-medium text-gray-800">{upload.name}</p>
                          <div className="flex items-center gap-2 mt-1 text-xs text-gray-400">
                            <span>{upload.date}</span>
                            {upload.duration && (
                              <>
                                <span className="text-gray-300">·</span>
                                <Clock size={11} />
                                <span>{upload.duration}</span>
                              </>
                            )}
                          </div>
                        </div>
                        {upload.status === "evaluated" && (
                          <div className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${getScoreBg(upload.aiScore)}`}>
                            {upload.aiScore}/100
                          </div>
                        )}
                        {upload.status === "processing" && (
                          <Badge variant="warning">جارٍ التقييم...</Badge>
                        )}
                        {upload.status === "pending" && (
                          <Badge>في الانتظار</Badge>
                        )}
                      </div>

                      {upload.status === "evaluated" && upload.aiFeedback && (
                        <div className="mt-3 bg-primary-50 border border-primary-100 rounded-lg p-3">
                          <div className="flex items-center gap-1.5 mb-1.5">
                            <Brain size={13} className="text-primary-600" />
                            <span className="text-xs font-semibold text-primary-700">تقييم الذكاء الاصطناعي</span>
                          </div>
                          <p className="text-sm text-gray-600 leading-relaxed">{upload.aiFeedback}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

export function generateStaticParams() {
  return teachers.map((t) => ({ id: t.id }));
}
