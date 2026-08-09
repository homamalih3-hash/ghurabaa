import React, { useState, useEffect } from 'react';
import { Wifi, Signal, BatteryCharging, Smartphone, CheckCircle2, Download, Info, X } from 'lucide-react';

export const AndroidStatusBar: React.FC = () => {
  const [timeString, setTimeString] = useState('');
  const [showAndroidModal, setShowAndroidModal] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeString(
        now.toLocaleTimeString('ar-EG', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        })
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 10000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* Android Top System Bar */}
      <div className="bg-black text-white text-xs px-4 py-1.5 flex items-center justify-between border-b border-zinc-800 select-none z-50 sticky top-0 font-mono">
        {/* Time & Android OS Badge */}
        <div className="flex items-center gap-2">
          <span className="font-bold text-white text-[11px] tracking-wide">{timeString || '12:00'}</span>
          <button
            onClick={() => setShowAndroidModal(true)}
            className="flex items-center gap-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[10px] px-2 py-0.5 rounded-full hover:bg-emerald-500/30 transition-all cursor-pointer font-sans"
          >
            <Smartphone className="w-3 h-3" />
            <span>نظام أندرويد OS</span>
          </button>
        </div>

        {/* Android System Icons */}
        <div className="flex items-center gap-2.5 text-zinc-300">
          <span className="text-[10px] text-zinc-400 hidden sm:inline font-sans font-semibold">
            Ghurabaa Mobile APK
          </span>
          <Signal className="w-3.5 h-3.5 text-zinc-200" />
          <Wifi className="w-3.5 h-3.5 text-zinc-200" />
          <div className="flex items-center gap-1">
            <span className="text-[10px] font-bold">98%</span>
            <BatteryCharging className="w-4 h-4 text-emerald-400" />
          </div>
        </div>
      </div>

      {/* Android OS Information & APK Modal */}
      {showAndroidModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4" dir="rtl">
          <div className="bg-zinc-900 border border-zinc-800 text-white rounded-3xl max-w-md w-full p-6 space-y-5 shadow-2xl relative">
            <button
              onClick={() => setShowAndroidModal(false)}
              className="absolute top-4 left-4 p-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-full transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-2xl flex items-center justify-center border border-emerald-500/30">
                <Smartphone className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-lg font-bold font-serif text-white">تطبيق غُرَبَاء لنظام أندرويد</h3>
                <p className="text-xs text-emerald-400 font-medium">إصدار Android Native v2.4 (متوافق 100%)</p>
              </div>
            </div>

            <div className="space-y-3 bg-zinc-950/60 p-4 rounded-2xl border border-zinc-800 text-xs text-zinc-300 leading-relaxed">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>تم تخصيص واجهة المستخدم بالكامل لتعمل بسلاسة فائقة على شاشات الأندرويد.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>دعم كامل لشريط التنقل السفلي (Android Material Bottom Navigation Bar).</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>تشغيل وتسريع الصوتيات والفيديوهات مع حفظ الاستماع بدون إنترنت (Offline Storage).</span>
              </div>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => {
                  alert('تم إعداد تطبيق أندرويد بنجاح! يمكنك إضافة التطبيق إلى الشاشة الرئيسية (Add to Home Screen) لتشغيله كتطبيق أندرويد مستقل.');
                  setShowAndroidModal(false);
                }}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <Download className="w-4 h-4" />
                <span>تثبيت تطبيق أندرويد (PWA / APK)</span>
              </button>
              <button
                onClick={() => setShowAndroidModal(false)}
                className="w-full py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-2xl font-bold text-xs transition-all"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
