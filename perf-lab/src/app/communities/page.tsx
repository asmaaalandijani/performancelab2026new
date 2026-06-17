import AppLayout from "@/components/layout/AppLayout";
import { experts } from "@/lib/mockData";
import { MessageSquare, FileText, Star, Users, ArrowLeft, Brain, BookOpen } from "lucide-react";
import Link from "next/link";

export default function CommunitiesPage() {
  return (
    <AppLayout title="مجتمعات التعلم" subtitle="تعلّم، شارك، وتطور مع زملائك والمتخصصين">
      {/* Hero cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { href: "/communities/coach",   icon: Brain,         label: "المختبر الخاص",   desc: "تحدّث مع مختبرك الخاص المتاح 24/7 لدعمك المهني",               badge: "جديد" },
          { href: "/communities/forum",   icon: MessageSquare, label: "المختبر",          desc: "شارك تجاربك واستفسر من زملائك المعلمين"                              },
          { href: "/communities/cases",   icon: Star,          label: "الحالات والقصص",  desc: "تعلّم من قصص النجاح الحقيقية في الفصول الدراسية"                   },
          { href: "/communities/experts", icon: Users,         label: "المختصون",         desc: "تواصل مع خبراء التربية واحجز جلسة استشارية"                        },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="bg-white rounded-xl border border-gray-100 card-shadow hover:border-primary-300 hover:card-shadow-md transition-all p-5 group relative"
          >
            {item.badge && (
              <span className="absolute top-3 left-3 bg-primary-500 text-white text-xs font-medium px-2 py-0.5 rounded-full">
                {item.badge}
              </span>
            )}
            <item.icon size={26} className="text-primary-500 mb-3" />
            <h3 className="font-bold text-gray-800 mb-1">{item.label}</h3>
            <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
            <div className="flex items-center gap-1 mt-3 text-sm font-medium text-primary-600 group-hover:gap-2 transition-all">
              استكشف <ArrowLeft size={13} />
            </div>
          </Link>
        ))}
      </div>

      {/* Available experts */}
      <div className="bg-white rounded-xl border border-gray-100 card-shadow mb-6">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800 flex items-center gap-2">
            <BookOpen size={16} className="text-primary-500" />
            المختصون المتاحون الآن
          </h2>
          <Link href="/communities/experts" className="text-sm text-primary-600 font-medium hover:underline">عرض الكل</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-gray-50">
          {experts.filter((e) => e.available).map((expert) => (
            <div key={expert.id} className="flex items-start gap-4 p-5">
              <div className="relative flex-shrink-0">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold" style={{ backgroundColor: expert.avatarColor }}>
                  {expert.avatarInitials}
                </div>
                <span className="absolute bottom-0 left-0 w-3 h-3 rounded-full border-2 border-white bg-green-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-800">{expert.name}</p>
                <p className="text-xs text-gray-500 mt-0.5">{expert.specialization}</p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-xs font-semibold text-primary-600">★ {expert.rating}</span>
                  <span className="text-xs text-gray-400">{expert.reviewCount} تقييم</span>
                  <Link href="/communities/experts" className="text-xs bg-primary-500 text-white px-3 py-1 rounded-full font-medium hover:bg-primary-600 transition-colors">
                    احجز جلسة
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "معلمون مسجلون",       value: "52,800", icon: Users         },
          { label: "موضوع في المختبر",    value: "1,240",  icon: MessageSquare },
          { label: "قصة نجاح منشورة",    value: "456",    icon: Star          },
          { label: "مختص معتمد",          value: "78",     icon: FileText      },
        ].map((item) => (
          <div key={item.label} className="bg-white rounded-xl border border-gray-100 card-shadow p-4 flex items-center gap-3">
            <item.icon size={18} className="text-primary-500 flex-shrink-0" />
            <div>
              <p className="text-lg font-bold text-gray-800">{item.value}</p>
              <p className="text-xs text-gray-500">{item.label}</p>
            </div>
          </div>
        ))}
      </div>
    </AppLayout>
  );
}
