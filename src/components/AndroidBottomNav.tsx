import React, { useState } from 'react';
import {
  Headphones,
  BookOpen,
  Bell,
  Megaphone,
  Download,
  Grid,
  Briefcase,
  Building2,
  X,
  ChevronUp
} from 'lucide-react';
import { MainTab } from '../types';

interface AndroidBottomNavProps {
  activeTab: MainTab;
  setActiveTab: (tab: MainTab) => void;
  downloadedCount: number;
  urgentNewsCount: number;
}

export const AndroidBottomNav: React.FC<AndroidBottomNavProps> = ({
  activeTab,
  setActiveTab,
  downloadedCount,
  urgentNewsCount,
}) => {
  const [showMoreMenu, setShowMoreMenu] = useState(false);

  const mainNavItems: { id: MainTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'home', label: 'الرئيسية', icon: <Headphones className="w-5 h-5" /> },
    { id: 'library', label: 'الإصدارات', icon: <BookOpen className="w-5 h-5" /> },
    { id: 'breaking_news', label: 'النبأ', icon: <Bell className="w-5 h-5" />, badge: urgentNewsCount },
    { id: 'spokesperson', label: 'المتحدث', icon: <Megaphone className="w-5 h-5" /> },
    { id: 'offline', label: 'الأوفلاين', icon: <Download className="w-5 h-5" />, badge: downloadedCount },
  ];

  const secondaryNavItems: { id: MainTab; label: string; description: string; icon: React.ReactNode }[] = [
    { id: 'himmah', label: 'حقيبة المسلم', description: 'المستندات والكتب والتجميعات المنهجية', icon: <Briefcase className="w-5 h-5 text-emerald-400" /> },
    { id: 'gallery', label: 'المؤسسات الإعلامية', description: 'الأصداء والمواد الخاصة بالمؤسسات', icon: <Building2 className="w-5 h-5 text-amber-400" /> },
  ];

  return (
    <>
      {/* Android Material Bottom Navigation Bar */}
      <nav
        className="fixed bottom-0 inset-x-0 bg-black text-white border-t border-zinc-800 z-40 select-none pb-safe"
        dir="rtl"
      >
        <div className="max-w-md mx-auto flex items-center justify-around h-16 px-2">
          {mainNavItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setShowMoreMenu(false);
                }}
                className={`flex-1 flex flex-col items-center justify-center py-1 transition-all relative ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {/* Active Pill Indicator */}
                <div
                  className={`flex items-center justify-center px-4 py-1 rounded-full transition-all duration-300 ${
                    isActive ? 'bg-zinc-800 text-emerald-400 shadow-md scale-105' : 'bg-transparent'
                  }`}
                >
                  {item.icon}
                </div>

                <span className={`text-[11px] font-bold mt-0.5 tracking-tight ${isActive ? 'text-white font-extrabold' : 'text-zinc-400'}`}>
                  {item.label}
                </span>

                {/* Badge */}
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="absolute top-1 right-2.5 bg-emerald-500 text-black text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          {/* More Items Button */}
          <button
            onClick={() => setShowMoreMenu(!showMoreMenu)}
            className={`flex-1 flex flex-col items-center justify-center py-1 transition-all ${
              ['himmah', 'gallery'].includes(activeTab) || showMoreMenu
                ? 'text-emerald-400 font-bold'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <div
              className={`flex items-center justify-center px-3 py-1 rounded-full transition-all ${
                ['himmah', 'gallery'].includes(activeTab) || showMoreMenu ? 'bg-zinc-800 text-emerald-400' : ''
              }`}
            >
              {showMoreMenu ? <ChevronUp className="w-5 h-5" /> : <Grid className="w-5 h-5" />}
            </div>
            <span className="text-[11px] font-bold mt-0.5">المزيد</span>
          </button>
        </div>

        {/* Android Gesture Navigation Pill at Bottom Edge */}
        <div className="w-full flex justify-center py-1 bg-black">
          <div className="w-28 h-1 bg-zinc-700 rounded-full" />
        </div>
      </nav>

      {/* Android Slide-up More Navigation Sheet */}
      {showMoreMenu && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex flex-col justify-end" dir="rtl">
          <div className="bg-zinc-900 border-t border-zinc-800 rounded-t-3xl p-6 space-y-4 max-w-md mx-auto w-full text-white shadow-2xl animate-in slide-in-from-bottom duration-200">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div className="flex items-center gap-2">
                <Grid className="w-5 h-5 text-emerald-400" />
                <h3 className="font-bold text-sm font-serif">الأقسام الإضافية في تطبيق أندرويد</h3>
              </div>
              <button
                onClick={() => setShowMoreMenu(false)}
                className="p-1.5 bg-zinc-800 hover:bg-zinc-700 rounded-full text-zinc-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              {secondaryNavItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setShowMoreMenu(false);
                    }}
                    className={`w-full flex items-center gap-3 p-3.5 rounded-2xl border text-right transition-all ${
                      isActive
                        ? 'bg-zinc-800 border-emerald-500/50 text-white shadow-md'
                        : 'bg-zinc-950/80 border-zinc-800 hover:bg-zinc-800/80 text-zinc-300'
                    }`}
                  >
                    <div className="p-2.5 rounded-xl bg-zinc-800 border border-zinc-700">
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">{item.label}</div>
                      <p className="text-xs text-zinc-400 mt-0.5">{item.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
