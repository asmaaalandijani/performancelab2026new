"use client";
import { useState, useRef, useEffect } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Send, Brain, RefreshCw, Sparkles, Mic, MicOff, Keyboard } from "lucide-react";

interface Message {
  id: number;
  role: "user" | "ai";
  text: string;
  time: string;
}

const suggestedTopics = [
  "كيف أحسّن نتائج اختبارات القياس لطلابي؟",
  "خطة تطوير مهني مخصصة لمادة الرياضيات",
  "استراتيجيات للتعامل مع الطلاب ضعيفي الدافعية",
  "تجارب ناجحة في توظيف التقنية بالفصل",
  "كيف أطبّق التمايز التعليمي في فصل كبير؟",
  "أساليب التقييم التكويني السريع",
];

const aiResponses: Record<string, string> = {
  default: `بالتأكيد، يسعدني مساعدتك! هذا موضوع مهم جدًا في التطوير المهني للمعلمين.

بناءً على أحدث أبحاث التربية والتعليم، إليك بعض التوصيات:

**أولًا: التشخيص المبكر**
ابدأ بفهم احتياجات طلابك الفعلية من خلال أنشطة قصيرة في بداية الوحدة.

**ثانيًا: التنويع في الاستراتيجيات**
لا تعتمد على أسلوب واحد — نوّع بين التعلم التعاوني، والعمل الفردي، والنقاش الصفي.

**ثالثًا: التغذية الراجعة الفورية**
قدّم تغذية راجعة محددة وبنّاءة بدلًا من التقييمات العامة.

هل تودّ أن نتعمق في أي من هذه النقاط؟`,
};

function getAIResponse(message: string): string {
  if (message.includes("قياس") || message.includes("اختبار")) {
    return `بناءً على بياناتك، معدّل طلابك في اختبارات القياس يمكن تحسينه بالخطوات التالية:

**تحليل نقاط الضعف الشائعة**
راجع نتائج الاختبارات السابقة وحدّد المفاهيم التي يخطئ فيها غالبية الطلاب.

**التدريب المنتظم بأسئلة القياس**
خصّص 5-10 دقائق في نهاية كل حصة لأسئلة على نمط اختبارات القياس.

**التغذية الراجعة الفورية**
لا تنتظر الاختبار — أعطِ تغذية راجعة بعد كل تمرين قصير.

هل تريد نموذجًا لخطة مراجعة أسبوعية؟`;
  }
  if (message.includes("خطة") || message.includes("تطوير مهني")) {
    return `استناداً لبيانات أدائك، إليك خطة تطوير مهني مقترحة:

**محاور التطوير المقترحة لك:**

📌 **إدارة الوقت داخل الحصة** — من أبرز مجالات التطوير
📌 **التقييم التكويني** — تطوير أدوات قياس سريعة
📌 **التمايز التعليمي** — مراعاة الفروق الفردية

**جدول زمني مقترح:**
- الشهر 1: تطوير أدوات التقييم التكويني
- الشهر 2: تطبيق استراتيجيات التمايز
- الشهر 3: قياس الأثر ومراجعة الخطة

هل تودّ تعديل الأولويات؟`;
  }
  if (message.includes("مشاركة") || message.includes("تفاعل")) {
    return `رائع أنك تفكر في تحسين مشاركة الطلاب!

**استراتيجيات فعّالة لزيادة المشاركة:**

🎯 **تقنية "فكّر-زاوج-شارك"**: دقيقتان للتفكير الفردي قبل النقاش الجماعي.

🎲 **الاختيار العشوائي**: يجعل الجميع في حالة تأهب.

🙋 **بطاقات المشاركة**: توزيع المشاركة على جميع الطلاب.

📱 **أدوات التصويت الرقمي**: Mentimeter أو Kahoot لأسئلة آنية.

أيّ من هذه الاستراتيجيات تريد تطبيقها أولًا؟`;
  }
  if (message.includes("تمايز") || message.includes("فروق")) {
    return `التمايز التعليمي من أكثر الموضوعات التي يسأل عنها المعلمون:

📊 **تمايز المحتوى**: نفس المفهوم بمستويات مختلفة.

🛤️ **تمايز العملية**: اختيار بين النشاط البصري، والسمعي، والحركي.

🎯 **تمايز المنتج**: التعبير عن الفهم بطريقة الطالب المفضلة.

**نصيحة**: ابدأ بمستويين فقط (مبتدئ/متقدم).

هل تريد نموذجًا لخطة درس مع التمايز؟`;
  }
  if (message.includes("ضغط") || message.includes("توازن") || message.includes("إرهاق")) {
    return `أقدّر صراحتك، وهذا موضوع بالغ الأهمية:

⏰ **حدود زمنية واضحة**: وقت محدد للتصحيح والتحضير.

🔋 **قاعدة 80/20**: 80% من النتائج تأتي من 20% من الجهود.

🤝 **التخطيط التعاوني**: شارك إعداد الدروس مع زملائك.

🌿 **حدود مع التكنولوجيا**: لا تردّ على رسائل العمل بعد وقت محدد.

هل تريد وضع خطة أسبوعية مخصصة لك؟`;
  }
  return aiResponses.default;
}

export default function CoachPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "ai",
      text: `مرحبًا سارة! أنا مختبرك الخاص في مختبر الأداء 👋

أنا هنا لمساعدتك في:
• **خطة تطويرك المهني** بناءً على بياناتك الفعلية
• **التحضير للدروس** ومعالجة التحديات الصفية
• **تحليل نتائج اختبارات القياس** وتقديم توصيات مخصصة
• **الدعم المهني** في أي وقت

ما الذي تودّ العمل عليه اليوم؟`,
      time: "الآن",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [inputMode, setInputMode] = useState<"voice" | "text">("voice");
  const [isRecording, setIsRecording] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const now = new Date().toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" });
    const userMsg: Message = { id: Date.now(), role: "user", text, time: now };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    setTimeout(() => {
      const aiMsg: Message = {
        id: Date.now() + 1,
        role: "ai",
        text: getAIResponse(text),
        time: new Date().toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, aiMsg]);
      setLoading(false);
    }, 1500);
  };

  const toggleRecording = () => {
    setIsRecording((prev) => !prev);
    if (isRecording) {
      sendMessage("كيف أحسّن نتائج اختبارات القياس لطلابي؟");
    }
  };

  return (
    <AppLayout title="المختبر الخاص" subtitle="مجتمعات التعلم • محادثة مباشرة مع مختبرك">
      <div className="max-w-3xl mx-auto flex flex-col h-[calc(100vh-180px)]">
        {/* Suggested topics */}
        <div className="mb-4">
          <p className="text-xs font-medium text-gray-500 mb-2 flex items-center gap-1.5">
            <Sparkles size={12} />
            موضوعات مقترحة بناءً على بياناتك
          </p>
          <div className="flex flex-wrap gap-2">
            {suggestedTopics.map((topic) => (
              <button
                key={topic}
                onClick={() => sendMessage(topic)}
                className="text-xs px-3 py-1.5 bg-white border border-gray-200 rounded-full text-gray-600 hover:border-primary-300 hover:text-primary-600 transition-colors"
              >
                {topic}
              </button>
            ))}
          </div>
        </div>

        {/* Chat */}
        <div className="flex-1 bg-white rounded-xl border border-gray-100 card-shadow flex flex-col overflow-hidden">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                {msg.role === "ai" && (
                  <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center flex-shrink-0 mt-1">
                    <Brain size={15} className="text-white" />
                  </div>
                )}
                <div className={`max-w-[80%] ${msg.role === "user" ? "items-end" : "items-start"} flex flex-col gap-1`}>
                  <div
                    className={`px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                      msg.role === "ai" ? "bubble-ai" : "bubble-user"
                    }`}
                    dangerouslySetInnerHTML={{
                      __html: msg.text.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>"),
                    }}
                  />
                  <span className="text-xs text-gray-400 px-1">{msg.time}</span>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center flex-shrink-0">
                  <Brain size={15} className="text-white" />
                </div>
                <div className="bubble-ai px-4 py-3 flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-white/60 animate-bounce" style={{ animationDelay: "0ms" }} />
                  <div className="w-2 h-2 rounded-full bg-white/60 animate-bounce" style={{ animationDelay: "150ms" }} />
                  <div className="w-2 h-2 rounded-full bg-white/60 animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="border-t border-gray-100 p-4">
            {/* Mode toggle */}
            <div className="flex items-center justify-center gap-2 mb-3">
              <button
                onClick={() => setInputMode("voice")}
                className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
                  inputMode === "voice"
                    ? "bg-primary-500 text-white"
                    : "border border-gray-200 text-gray-500 hover:border-primary-300"
                }`}
              >
                <Mic size={12} />
                صوت
              </button>
              <button
                onClick={() => setInputMode("text")}
                className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
                  inputMode === "text"
                    ? "bg-primary-500 text-white"
                    : "border border-gray-200 text-gray-500 hover:border-primary-300"
                }`}
              >
                <Keyboard size={12} />
                كتابة
              </button>
            </div>

            {inputMode === "voice" ? (
              <div className="flex flex-col items-center gap-3">
                <button
                  onClick={toggleRecording}
                  className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-all ${
                    isRecording
                      ? "bg-red-500 hover:bg-red-600 animate-pulse"
                      : "bg-primary-500 hover:bg-primary-600 hover:scale-105"
                  }`}
                >
                  {isRecording ? <MicOff size={22} className="text-white" /> : <Mic size={22} className="text-white" />}
                </button>
                <p className="text-xs text-gray-400">
                  {isRecording ? "جارٍ التسجيل... اضغط للإيقاف" : "اضغط للتحدث"}
                </p>
              </div>
            ) : (
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      sendMessage(input);
                    }
                  }}
                  placeholder="اكتب سؤالك أو استفسارك هنا..."
                  className="flex-1 px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-400"
                />
                <button
                  onClick={() => sendMessage(input)}
                  disabled={!input.trim() || loading}
                  className="w-10 h-10 flex items-center justify-center bg-primary-500 text-white rounded-xl hover:bg-primary-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex-shrink-0"
                >
                  <Send size={16} />
                </button>
                <button
                  onClick={() => setMessages((prev) => [prev[0]])}
                  className="w-10 h-10 flex items-center justify-center border border-gray-200 text-gray-400 rounded-xl hover:bg-gray-50 transition-colors flex-shrink-0"
                  title="محادثة جديدة"
                >
                  <RefreshCw size={15} />
                </button>
              </div>
            )}
            <p className="text-xs text-gray-400 mt-2 text-center">
              المختبر الخاص يقدم توجيهات تربوية. للقضايا الحساسة، تواصل مع مختص بشري.
            </p>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
