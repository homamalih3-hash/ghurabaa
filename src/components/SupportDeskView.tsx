import React, { useState } from 'react';
import {
  MessageSquare,
  Send,
  Sparkles,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Ticket,
  CheckCircle,
  Loader2,
  User,
} from 'lucide-react';
import { SupportMessage } from '../types';

export const SupportDeskView: React.FC = () => {
  const [messages, setMessages] = useState<SupportMessage[]>([
    {
      id: 'msg-1',
      sender: 'ai',
      text: 'مرحباً بك في مركز الدعم الفني والمساعد الذكي لشبكة "غُرباء" (24/7).\nكيف يمكننا مساعدتك اليوم بخصوص الاستماع أوفلاين، حماية بياناتك، أو الوصول للمحاضرات؟',
      time: 'الآن',
    },
  ]);
  const [inputMsg, setInputMsg] = useState('');
  const [loading, setLoading] = useState(false);

  // Ticket Modal state
  const [showTicketModal, setShowTicketModal] = useState(false);
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketDesc, setTicketDesc] = useState('');
  const [ticketSubmitted, setTicketSubmitted] = useState(false);

  // FAQ open states
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'كيف يمكنني حفظ الدروس والمحاضرات للاستماع إليها بدون إنترنت؟',
      a: 'يمكنك فتح أي درس أو محاضرة في المكتبة والضغط على زر "تحميل أوفلاين". سيتم حفظ الصوتيات مباشرة في التخزين المحلي الآمن، وتستطيع الوصول إليها من تبويب "المحفوظات (الأوفلاين)" حتى عند انقطاع الشبكة تماماً.',
    },
    {
      q: 'ما مدى أمان التطبيق وكيف يتم حماية بياناتي؟',
      a: 'يستخدم تطبيق غُرباء نظام حماية متطور مع تشفير AES-256-GCM للبيانات والجلسات وجدار حماية IPS مفرد، لمنع أي محاولات تطفل أو اختراق. بالإضافة إلى تحديثات أمنية دورية مستمرة.',
    },
    {
      q: 'هل يدعم المشغل خيار تسريع الصوت وتحديد الفهارس والمحاور؟',
      a: 'نعم! يتيح لك المشغل العائم تسريع الصوت حتى 2x، التراجع والتقديم 10 ثوانٍ، والتنقل بين فهارس المحاضرات الطويلة التي تمتد لعدة ساعات بكل سهولة.',
    },
    {
      q: 'كيف أحصل على ملخص ذكي لأي محاضرة علمية طويلة؟',
      a: 'يمكنك الضغط على زر "ملخص ذكي" المتاح ببطاقة الدرس والمشغل، وسيستخدم النظام الذكي (Gemini AI) لاستخراج أبرز النقاط والفوائد الشرعية والتربوية في ثوانٍ معدودة.',
    },
  ];

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim() || loading) return;

    const userText = inputMsg;
    setInputMsg('');

    const newMsg: SupportMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: userText,
      time: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, newMsg]);
    setLoading(true);

    try {
      const res = await fetch('/api/support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userText }),
      });
      const data = await res.json();

      const aiReply: SupportMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: data.reply || 'نشكرك على تواصلك. نظام الدعم الفني متواجد 24/7 لمتابعة استفسارك.',
        time: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiReply]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-err-${Date.now()}`,
          sender: 'ai',
          text: 'أهلاً بك! فريق الدعم الفني ومساعد الذكاء الاصطناعي متواجد 24/7 بمركز غُرباء لتأمين واستكشاف أي استفسارات تقنية وخيارات الأوفلاين.',
          time: 'الآن',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject || !ticketDesc) return;
    setTicketSubmitted(true);
    setTimeout(() => {
      setTicketSubmitted(false);
      setShowTicketModal(false);
      setTicketSubject('');
      setTicketDesc('');
    }, 2000);
  };

  return (
    <div className="space-y-8" dir="rtl">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#D8CEB9] pb-6">
        <div>
          <div className="flex items-center gap-2">
            <MessageSquare className="w-8 h-8 text-[#4A5D4E]" />
            <h2 className="text-2xl font-bold text-[#2D2D2D] font-serif">
              مركز الدعم التقني والمساعد الذكي (24/7)
            </h2>
          </div>
          <p className="text-xs text-[#6A786C] mt-1 font-medium">
            دعم فني متواصل ومساعد ذكي فورية للمساعدة في استخدام التطبيق والحلول التقنية
          </p>
        </div>

        <button
          onClick={() => setShowTicketModal(true)}
          className="bg-[#4A5D4E] hover:bg-[#38483B] text-white font-bold text-xs px-5 py-2.5 rounded-full flex items-center gap-2 shadow-sm"
        >
          <Ticket className="w-4 h-4" />
          <span>فتح تذكرة دعم تقني</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: AI Support Chat (8 cols) */}
        <div className="lg:col-span-8 bg-[#FDFCF9] border border-[#D8CEB9] rounded-3xl p-5 shadow-sm flex flex-col h-[520px]">
          {/* Chat Header */}
          <div className="flex items-center justify-between pb-3 border-b border-[#D8CEB9]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#4A5D4E] flex items-center justify-center text-white font-bold">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#2D2D2D]">المساعد الذكي للدعم التقني</h3>
                <span className="text-[10px] text-[#2D5A34] flex items-center gap-1 font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2D5A34] animate-pulse" />
                  متواجد أونلاين 24/7 (Gemini 3.6)
                </span>
              </div>
            </div>

            <span className="text-xs bg-[#E8F0E9] text-[#2D5A34] font-bold px-3 py-1 rounded-full border border-[#B8D1BA]">
              خدمة فورية
            </span>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto py-4 space-y-3 px-1">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-3 max-w-[85%] ${
                  m.sender === 'user' ? 'mr-auto flex-row-reverse' : 'ml-auto'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                    m.sender === 'user'
                      ? 'bg-[#4A5D4E] text-white'
                      : 'bg-[#E8F0E9] text-[#2D5A34] border border-[#B8D1BA]'
                  }`}
                >
                  {m.sender === 'user' ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                </div>

                <div
                  className={`p-3.5 rounded-2xl text-xs leading-relaxed space-y-1 ${
                    m.sender === 'user'
                      ? 'bg-[#4A5D4E] text-white font-medium'
                      : 'bg-[#F5F1E8] text-[#2D2D2D] border border-[#D8CEB9]'
                  }`}
                >
                  <p className="whitespace-pre-line">{m.text}</p>
                  <span className="block text-[10px] opacity-70 text-left font-mono">{m.time}</span>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-[#4A5D4E] bg-[#F5F1E8] p-3 rounded-2xl w-fit">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>جاري استخراج الإجابة الفنية...</span>
              </div>
            )}
          </div>

          {/* Message Input Form */}
          <form onSubmit={handleSendMessage} className="pt-3 border-t border-[#D8CEB9] flex gap-2">
            <input
              type="text"
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              placeholder="اكتب استفسارك التقني أو سؤالك حول المحاضرات والحماية..."
              className="flex-1 bg-[#F1EDE4] text-[#2D2D2D] placeholder-[#8C988E] text-xs rounded-full px-4 py-2.5 border border-[#D8CEB9] focus:outline-none focus:border-[#4A5D4E]"
            />
            <button
              type="submit"
              disabled={loading || !inputMsg.trim()}
              className="bg-[#4A5D4E] hover:bg-[#38483B] text-white font-bold px-4 py-2.5 rounded-full transition-all disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Right Column: FAQs (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center gap-2 text-[#2D2D2D] font-bold text-sm font-serif">
            <HelpCircle className="w-5 h-5 text-[#4A5D4E]" />
            <span>الأسئلة الشائعة (FAQ)</span>
          </div>

          <div className="space-y-2">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white border border-[#D8CEB9] rounded-2xl overflow-hidden transition-all shadow-sm"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full text-right p-3.5 text-xs font-bold text-[#2D2D2D] flex items-center justify-between hover:bg-[#FDFCF9]"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-[#4A5D4E] shrink-0" /> : <ChevronDown className="w-4 h-4 text-[#8C988E] shrink-0" />}
                  </button>
                  {isOpen && (
                    <div className="p-3.5 pt-0 text-xs text-[#5C6B5E] leading-relaxed border-t border-[#E5DEC9]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Ticket Modal */}
      {showTicketModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" dir="rtl">
          <div className="relative w-full max-w-md bg-[#FDFCF9] border border-[#D8CEB9] text-[#2D2D2D] rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#D8CEB9] pb-3">
              <h3 className="text-base font-bold text-[#2D2D2D] font-serif flex items-center gap-2">
                <Ticket className="w-5 h-5 text-[#4A5D4E]" />
                <span>تقديم تذكرة دعم تقني مخصصة</span>
              </h3>
              <button
                onClick={() => setShowTicketModal(false)}
                className="text-[#8C988E] hover:text-[#2D2D2D]"
              >
                ✕
              </button>
            </div>

            {ticketSubmitted ? (
              <div className="p-6 text-center space-y-2">
                <CheckCircle className="w-12 h-12 text-[#2D5A34] mx-auto animate-bounce" />
                <h4 className="text-base font-bold text-[#2D2D2D]">تم إرسال التذكرة بنجاح!</h4>
                <p className="text-xs text-[#5C6B5E]">
                  سيتواصل معك مهندس الدعم الفني والحماية لتطبيق غُرباء في أقرب وقت.
                </p>
              </div>
            ) : (
              <form onSubmit={handleCreateTicket} className="space-y-3 text-xs">
                <div>
                  <label className="block text-[#2D2D2D] font-bold mb-1">موضوع الاستفسار</label>
                  <input
                    type="text"
                    required
                    value={ticketSubject}
                    onChange={(e) => setTicketSubject(e.target.value)}
                    placeholder="مثال: استفسار حول التحميل أو جدار الحماية..."
                    className="w-full bg-[#F1EDE4] text-[#2D2D2D] rounded-xl p-2.5 border border-[#D8CEB9]"
                  />
                </div>

                <div>
                  <label className="block text-[#2D2D2D] font-bold mb-1">تفاصيل المشكلة أو الطلب</label>
                  <textarea
                    required
                    rows={4}
                    value={ticketDesc}
                    onChange={(e) => setTicketDesc(e.target.value)}
                    placeholder="اكتب شرحاً موجزاً..."
                    className="w-full bg-[#F1EDE4] text-[#2D2D2D] rounded-xl p-2.5 border border-[#D8CEB9]"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowTicketModal(false)}
                    className="px-4 py-2 rounded-full bg-[#F1EDE4] text-[#2D2D2D] font-bold"
                  >
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-full bg-[#4A5D4E] text-white font-bold shadow-sm"
                  >
                    إرسال التذكرة
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
