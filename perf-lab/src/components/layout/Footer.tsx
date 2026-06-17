import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 px-6 py-4">
      <div className="flex flex-wrap items-center justify-center gap-8">
        <span className="text-xs text-gray-400 font-medium">بواسطة</span>

        {/* Talemia */}
        <div className="relative w-28 h-10">
          <Image
            src="/talemia-logo.png"
            alt="التعليمية - Talemia"
            fill
            style={{ objectFit: "contain", objectPosition: "center" }}
            sizes="112px"
          />
        </div>

        <span className="text-gray-200">|</span>

        {/* NIEPD — logo only, bigger */}
        <div className="relative w-14 h-14">
          <Image
            src="/niepd-logo.png"
            alt="المعهد الوطني للتطوير المهني التعليمي"
            fill
            style={{ objectFit: "contain", objectPosition: "center" }}
            sizes="56px"
          />
        </div>

        <span className="text-gray-200 hidden sm:block">|</span>

        <p className="text-xs text-gray-400 hidden sm:block">
          مختبر الأداء للمعلمين © 1446هـ
        </p>
      </div>
    </footer>
  );
}
