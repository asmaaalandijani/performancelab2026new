"use client";
import { useState, use } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { teachers } from "@/lib/mockData";
import { Upload, Mic, FileText, Video, CheckCircle, Brain, ArrowRight } from "lucide-react";
import Link from "next/link";

interface Props {
  params: Promise<{ id: string }>;
}

export default function UploadPage({ params }: Props) {
  const { id } = use(params);
  const teacher = teachers.find((t) => t.id === id);
  const [step, setStep] = useState<"select" | "upload" | "processing" | "done">("select");
  const [fileType, setFileType] = useState<"audio" | "document" | "video" | null>(null);
  const [fileName, setFileName] = useState("");
  const [notes, setNotes] = useState("");
  const [dragOver, setDragOver] = useState(false);

  const handleUpload = () => {
    if (!fileType || !fileName) return;
    setStep("processing");
    setTimeout(() => setStep("done"), 3000);
  };

  const mockAIFeedback = {
    score: 86,
    feedback:
      "الحصة منظمة جيدًا مع وضوح في الأهداف التعليمية. استخدام أسئلة استفزاز التفكير ممتاز. يُلاحظ توزيع عادل للمشاركة بين الطلاب. يُنصح بزيادة فترة التفكير الصامت بعد الأسئلة المفتوحة للسماح بمعالجة أعمق.",
    aspects: [
      { name: "وضوح الأهداف", score: 92 },
      { name: "جودة الشرح", score: 88 },
      { name: "إشراك الطلاب", score: 85 },
      { name: "إدارة الوقت", score: 78 },
      { name: "التقييم التكويني", score: 82 },
    ],
  };

  if (!teacher) return null;

  return (
    <AppLayout
      title="رفع عمل للتقييم"
      subtitle={`${teacher.name} • ${teacher.subject}`}
    >
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
        <Link href="/teachers" className="hover:text-primary-600 transition-colors">المعلمون</Link>
        <ArrowRight size={14} className="rotate-180" />
        <Link href={`/teachers/${id}`} className="hover:text-primary-600 transition-colors">{teacher.name}</Link>
        <ArrowRight size={14} className="rotate-180" />
        <span className="text-gray-600">رفع عمل</span>
      </div>

      <div className="max-w-2xl mx-auto">
        {step === "select" && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">اختر نوع العمل</h2>
            <div className="grid grid-cols-3 gap-4">
              {[
                { type: "audio" as const, icon: Mic, label: "تسجيل صوتي", desc: "MP3 أو WAV حتى 100MB", color: "text-primary-600", bg: "bg-primary-50 border-primary-200" },
                { type: "document" as const, icon: FileText, label: "مستند أو خطة", desc: "PDF أو Word حتى 20MB", color: "text-blue-600", bg: "bg-blue-50 border-blue-200" },
                { type: "video" as const, icon: Video, label: "مقطع فيديو", desc: "MP4 حتى 500MB", color: "text-purple-600", bg: "bg-purple-50 border-purple-200" },
              ].map((item) => (
                <button
                  key={item.type}
                  onClick={() => { setFileType(item.type); setStep("upload"); }}
                  className={`flex flex-col items-center gap-3 p-5 rounded-xl border-2 transition-all hover:shadow-md ${item.bg}`}
                >
                  <div className={`w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm`}>
                    <item.icon size={24} className={item.color} />
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-gray-800 text-sm">{item.label}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{item.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === "upload" && (
          <div className="bg-white rounded-xl border border-gray-100 card-shadow p-6 space-y-5">
            <h2 className="text-lg font-semibold text-gray-800">
              رفع {fileType === "audio" ? "تسجيل صوتي" : fileType === "document" ? "مستند" : "مقطع فيديو"}
            </h2>

            {/* Drop zone */}
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                const file = e.dataTransfer.files[0];
                if (file) setFileName(file.name);
              }}
              className={`border-2 border-dashed rounded-xl p-10 text-center transition-colors cursor-pointer ${
                dragOver ? "border-primary-400 bg-primary-50" : "border-gray-200 hover:border-primary-300"
              }`}
              onClick={() => {
                const mockName = fileType === "audio" ? "تسجيل_درس.mp3" : fileType === "document" ? "خطة_الدرس.pdf" : "فيديو_درس.mp4";
                setFileName(mockName);
              }}
            >
              <Upload size={40} className="mx-auto mb-3 text-gray-300" />
              {fileName ? (
                <div>
                  <p className="font-semibold text-primary-600">{fileName}</p>
                  <p className="text-xs text-gray-400 mt-1">انقر لتغيير الملف</p>
                </div>
              ) : (
                <div>
                  <p className="text-gray-500 font-medium">اسحب الملف هنا أو انقر للاختيار</p>
                  <p className="text-xs text-gray-400 mt-1">انقر لمحاكاة رفع ملف</p>
                </div>
              )}
            </div>

            {/* Notes */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">
                ملاحظات للمقيّم (اختياري)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                placeholder="أضف أي سياق يساعد في التقييم، مثل: الهدف من الحصة، الصف الدراسي، أي تحديات واجهتها..."
                className="w-full px-4 py-3 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-400 resize-none"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep("select")}
                className="flex-1 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors font-medium"
              >
                رجوع
              </button>
              <button
                onClick={handleUpload}
                disabled={!fileName}
                className="flex-1 py-2.5 bg-primary-500 text-white rounded-lg text-sm font-semibold hover:bg-primary-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                إرسال للتقييم
              </button>
            </div>
          </div>
        )}

        {step === "processing" && (
          <div className="bg-white rounded-xl border border-gray-100 card-shadow p-10 text-center">
            <div className="w-16 h-16 rounded-full bg-primary-50 flex items-center justify-center mx-auto mb-4 animate-pulse">
              <Brain size={28} className="text-primary-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-800">يجري تقييم العمل...</h2>
            <p className="text-sm text-gray-500 mt-2">
              يقوم الذكاء الاصطناعي بتحليل المحتوى وإعداد التقييم التفصيلي
            </p>
            <div className="mt-6 space-y-2">
              {["تحليل المحتوى الصوتي", "تقييم أساليب التدريس", "قياس مستوى التفاعل", "إعداد التقرير"].map((step, i) => (
                <div key={step} className="flex items-center gap-3 text-sm text-gray-500 justify-center">
                  <div className={`w-4 h-4 rounded-full border-2 animate-spin ${i === 0 ? "border-primary-500 border-t-transparent" : "border-gray-200"}`} />
                  {step}
                </div>
              ))}
            </div>
          </div>
        )}

        {step === "done" && (
          <div className="space-y-4">
            <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
              <CheckCircle size={20} className="text-green-600 flex-shrink-0" />
              <div>
                <p className="font-semibold text-green-800">تم التقييم بنجاح!</p>
                <p className="text-sm text-green-700">{fileName}</p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 card-shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                  <Brain size={18} className="text-primary-600" />
                  تقرير الذكاء الاصطناعي
                </h3>
                <div className={`text-lg font-bold px-3 py-1.5 rounded-lg border ${
                  mockAIFeedback.score >= 85 ? "bg-green-50 text-green-700 border-green-200" : "bg-amber-50 text-amber-700 border-amber-200"
                }`}>
                  {mockAIFeedback.score}/100
                </div>
              </div>

              <p className="text-sm text-gray-600 leading-relaxed mb-5 bg-primary-50 border border-primary-100 rounded-lg p-4">
                {mockAIFeedback.feedback}
              </p>

              <div className="space-y-3">
                {mockAIFeedback.aspects.map((a) => (
                  <div key={a.name}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">{a.name}</span>
                      <span className="font-semibold text-gray-800">{a.score}</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${a.score >= 85 ? "bg-primary-500" : a.score >= 70 ? "bg-amber-400" : "bg-red-400"}`}
                        style={{ width: `${a.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => { setStep("select"); setFileName(""); setNotes(""); setFileType(null); }}
                className="flex-1 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors font-medium"
              >
                رفع عمل آخر
              </button>
              <Link
                href={`/teachers/${id}`}
                className="flex-1 py-2.5 bg-primary-500 text-white rounded-lg text-sm font-semibold hover:bg-primary-600 transition-colors text-center"
              >
                عرض الملف الكامل
              </Link>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
