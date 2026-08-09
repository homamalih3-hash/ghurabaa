import React from 'react';
import {
  Play,
  Clock,
  Sparkles,
  Headphones,
  BookOpen,
  Megaphone,
  WifiOff,
  UserCheck,
  Bell,
  Building2,
} from 'lucide-react';
import { Lecture, MainTab } from '../types';

interface HeroBannerProps {
  featuredLecture?: Lecture | null;
  onPlayLecture: (lecture: Lecture) => void;
  onOpenDetailModal: (lecture: Lecture) => void;
  setActiveTab: (tab: MainTab) => void;
  isSimulatedOffline: boolean;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  featuredLecture,
  onPlayLecture,
  onOpenDetailModal,
  setActiveTab,
}) => {
  return (
    <div className="relative overflow-hidden bg-black text-white py-12 px-6 sm:px-8 rounded-3xl border border-zinc-800 shadow-xl mb-8" dir="rtl">
      {/* Subtle Pattern Overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Spotlight Text */}
        <div className="lg:col-span-7 space-y-5">
          {featuredLecture ? (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-white text-black font-bold text-xs px-3.5 py-1 rounded-full flex items-center gap-1.5 shadow-xs">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>الإصدار البارز اليوم</span>
                </span>
                <span className="bg-zinc-800 text-zinc-200 text-xs px-3.5 py-1 rounded-full border border-zinc-700 font-medium">
                  {featuredLecture.category}
                </span>
                <span className="bg-zinc-800 text-zinc-300 text-xs px-3.5 py-1 rounded-full border border-zinc-700 font-mono flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>{featuredLecture.duration}</span>
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight font-serif">
                {featuredLecture.title}
              </h1>

              <p className="text-sm md:text-base text-zinc-300 leading-relaxed max-w-2xl font-light">
                {featuredLecture.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {/* Play Button */}
                <button
                  onClick={() => onPlayLecture(featuredLecture)}
                  className="flex items-center gap-2 bg-white text-black hover:bg-zinc-200 font-bold text-sm px-6 py-3 rounded-full shadow-md hover:scale-105 transition-all"
                >
                  <Play className="w-5 h-5 fill-current" />
                  <span>استمع الآن</span>
                </button>

                {/* View Details */}
                <button
                  onClick={() => onOpenDetailModal(featuredLecture)}
                  className="flex items-center gap-2 border border-zinc-600 hover:bg-zinc-900 text-white text-sm font-bold px-5 py-3 rounded-full transition-all"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>الفهرس والمحاور</span>
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-white text-black font-bold text-xs px-3.5 py-1 rounded-full flex items-center gap-1.5 shadow-xs">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>منصة غرباء الرسمية</span>
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight font-serif">
                مرحباً بك في تطبيق غرباء الشامل
              </h1>

              <p className="text-sm md:text-base text-zinc-300 leading-relaxed max-w-2xl font-light">
                تصفح أعداد صحيفة النبأ، حقيبة الهمة، والكلمات الرسمية والبيانات المباشرة من الأقسام الرئيسية في التطبيق.
              </p>
            </>
          )}

          {/* Quick Feature Navigation Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-zinc-800">
            <button
              onClick={() => setActiveTab('offline')}
              className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800 text-right hover:bg-zinc-800 transition-all group"
            >
              <div className="flex items-center gap-1.5 text-white text-xs font-bold mb-1">
                <WifiOff className="w-4 h-4" />
                <span>حفظ أوفلاين</span>
              </div>
              <p className="text-[11px] text-zinc-400">
                استماع متاح بدون إنترنت
              </p>
            </button>

            <button
              onClick={() => setActiveTab('library')}
              className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800 text-right hover:bg-zinc-800 transition-all group"
            >
              <div className="flex items-center gap-1.5 text-white text-xs font-bold mb-1">
                <Headphones className="w-4 h-4" />
                <span>الإصدارات</span>
              </div>
              <p className="text-[11px] text-zinc-400">
                دروس ومواد شاملة
              </p>
            </button>

            <button
              onClick={() => setActiveTab('spokesperson')}
              className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800 text-right hover:bg-zinc-800 transition-all group"
            >
              <div className="flex items-center gap-1.5 text-white text-xs font-bold mb-1">
                <Megaphone className="w-4 h-4" />
                <span>المتحدث الرسمي</span>
              </div>
              <p className="text-[11px] text-zinc-400">
                الكلمات والبيانات الرسمية
              </p>
            </button>

            <button
              onClick={() => setActiveTab('breaking_news')}
              className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800 text-right hover:bg-zinc-800 transition-all group"
            >
              <div className="flex items-center gap-1.5 text-white text-xs font-bold mb-1">
                <Bell className="w-4 h-4" />
                <span>صحيفة النبأ</span>
              </div>
              <p className="text-[11px] text-zinc-400">
                الأعداد والتقارير المباشرة
              </p>
            </button>

            <button
              onClick={() => setActiveTab('gallery')}
              className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800 text-right hover:bg-zinc-800 transition-all group"
            >
              <div className="flex items-center gap-1.5 text-white text-xs font-bold mb-1">
                <Building2 className="w-4 h-4" />
                <span>المؤسسات الإعلامية</span>
              </div>
              <p className="text-[11px] text-zinc-400">
                الفرقان، أجناد، الحياة، والدرع السني
              </p>
            </button>
          </div>
        </div>

        {/* Right Column: Featured Image & Speaker Badge */}
        <div className="lg:col-span-5 relative">
          <div className="relative rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl group">
            <img
              src={featuredLecture ? featuredLecture.posterUrl : 'https://images.unsplash.com/photo-1542816417-0983cbe82752?auto=format&fit=crop&q=80&w=800'}
              alt={featuredLecture ? featuredLecture.title : 'تطبيق غرباء'}
              className="w-full h-72 sm:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

            {/* Speaker Tag Overlay */}
            <div className="absolute bottom-4 right-4 left-4 p-4 rounded-2xl bg-black/85 backdrop-blur-md border border-zinc-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center font-bold shrink-0">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white font-serif">
                    {featuredLecture ? featuredLecture.speaker : 'تطبيق غرباء الإلكتروني'}
                  </h4>
                  <p className="text-xs text-zinc-400">
                    {featuredLecture ? (featuredLecture.speakerTitle || 'محاضر وشيخ إسلامي بارز') : 'المنصة الجامعة للإصدارات والتقارير'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
