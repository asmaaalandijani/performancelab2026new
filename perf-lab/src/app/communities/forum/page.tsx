"use client";
import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { forumPosts } from "@/lib/mockData";
import { MessageSquare, ThumbsUp, Eye, Pin, Search, Plus } from "lucide-react";

const categories = ["الكل", "الرياضيات", "اللغة العربية", "العلوم", "التقنية التعليمية", "إدارة الفصل", "التحفيز والدافعية"];

export default function ForumPage() {
  const [activeCategory, setActiveCategory] = useState("الكل");
  const [search, setSearch] = useState("");
  const [showCompose, setShowCompose] = useState(false);
  const [newTitle, setNewTitle] = useState("");

  const filtered = forumPosts.filter((p) => {
    const matchCat = activeCategory === "الكل" || p.category === activeCategory;
    const matchSearch = p.title.includes(search) || p.excerpt.includes(search);
    return matchCat && matchSearch;
  });

  return (
    <AppLayout title="مختبر المعلمين" subtitle="ناقش، تشارك الخبرات، واسأل زملاءك">
      {/* Actions bar */}
      <div className="flex items-center justify-between mb-4 gap-3 flex-wrap">
        <div className="relative flex-1 min-w-48 max-w-80">
          <Search size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ابحث في المختبر..."
            className="w-full pr-9 pl-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-200"
          />
        </div>
        <button
          onClick={() => setShowCompose(true)}
          className="flex items-center gap-2 bg-primary-500 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors"
        >
          <Plus size={16} />
          موضوع جديد
        </button>
      </div>

      {/* New post compose */}
      {showCompose && (
        <div className="bg-white rounded-xl border border-primary-200 card-shadow p-5 mb-5">
          <h3 className="font-semibold text-gray-800 mb-3">إنشاء موضوع جديد</h3>
          <input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="عنوان الموضوع..."
            className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-primary-200"
          />
          <textarea
            rows={3}
            placeholder="اكتب تفاصيل موضوعك أو سؤالك هنا..."
            className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-primary-200 resize-none"
          />
          <div className="flex gap-2">
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-2 flex-1 focus:outline-none text-gray-600 bg-white">
              <option value="">اختر الفئة...</option>
              {categories.slice(1).map((c) => <option key={c}>{c}</option>)}
            </select>
            <button
              onClick={() => setShowCompose(false)}
              className="px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50"
            >
              إلغاء
            </button>
            <button
              onClick={() => setShowCompose(false)}
              className="px-4 py-2 bg-primary-500 text-white rounded-lg text-sm font-semibold hover:bg-primary-600"
            >
              نشر
            </button>
          </div>
        </div>
      )}

      {/* Categories */}
      <div className="flex flex-wrap gap-2 mb-5">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-colors ${
              activeCategory === cat
                ? "bg-primary-500 text-white border-primary-500"
                : "border-gray-200 text-gray-600 hover:border-primary-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Posts */}
      <div className="space-y-3">
        {filtered.map((post) => (
          <div
            key={post.id}
            className="bg-white rounded-xl border border-gray-100 card-shadow p-5 hover:border-primary-200 transition-all cursor-pointer"
          >
            <div className="flex items-start gap-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                style={{ backgroundColor: "#006241" }}
              >
                {post.authorAvatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      {post.pinned && (
                        <span className="flex items-center gap-1 text-xs text-primary-600 font-medium">
                          <Pin size={11} />
                          مثبت
                        </span>
                      )}
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{post.category}</span>
                    </div>
                    <h3 className="font-semibold text-gray-800 mt-1 leading-snug hover:text-primary-600 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1.5 leading-relaxed line-clamp-2">{post.excerpt}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 mt-3 text-xs text-gray-400">
                  <span className="font-medium text-gray-600">{post.author}</span>
                  <span className="text-gray-300">·</span>
                  <span>{post.authorRole}</span>
                  <span className="text-gray-300">·</span>
                  <span>{post.date}</span>
                  <div className="flex items-center gap-3 mr-auto">
                    <span className="flex items-center gap-1">
                      <MessageSquare size={12} />
                      {post.replies}
                    </span>
                    <span className="flex items-center gap-1">
                      <ThumbsUp size={12} />
                      {post.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <Eye size={12} />
                      {post.views}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <MessageSquare size={40} className="mx-auto mb-3 opacity-30" />
          <p>لا توجد مواضيع في هذه الفئة</p>
        </div>
      )}
    </AppLayout>
  );
}
