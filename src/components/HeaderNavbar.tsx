import React, { useState } from 'react';
import {
  ShieldCheck,
  Download,
  Search,
  Menu,
  X,
  Headphones,
  BookOpen,
  Megaphone,
  Bell,
  Building2,
  Briefcase,
  WifiOff,
} from 'lucide-react';
import { MainTab, NewsAlert } from '../types';

interface HeaderNavbarProps {
  activeTab: MainTab;
  setActiveTab: (tab: MainTab) => void;
  breakingNews: NewsAlert[];
  onOpenNewsModal: (news: NewsAlert) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  isSimulatedOffline: boolean;
  setIsSimulatedOffline: (val: boolean) => void;
  downloadedCount: number;
}

export const HeaderNavbar: React.FC<HeaderNavbarProps> = ({
  activeTab,
  setActiveTab,
  breakingNews,
  onOpenNewsModal,
  searchQuery,
  setSearchQuery,
  isSimulatedOffline,
  setIsSimulatedOffline,
  downloadedCount,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const urgentNews = breakingNews.find((n) => n.isUrgent) || breakingNews[0];

  const navItems: { id: MainTab; label: string; icon: React.ReactNode; badge?: string | number }[] = [
    { id: 'home', label: 'الرئيسية', icon: <Headphones className="w-4 h-4" /> },
    { id: 'library', label: 'الإصدارات', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'spokesperson', label: 'المتحدث الرسمي', icon: <Megaphone className="w-4 h-4" /> },
    { id: 'breaking_news', label: 'صحيفة النبأ', icon: <Bell className="w-4 h-4" />, badge: breakingNews.filter(n => n.isUrgent).length },
    { id: 'gallery', label: 'المؤسسات الإعلامية', icon: <Building2 className="w-4 h-4" /> },
    { id: 'himmah', label: 'حقيبة المسلم', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'offline', label: 'المحفوظات (الأوفلاين)', icon: <Download className="w-4 h-4" />, badge: downloadedCount },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white text-black border-b border-zinc-200 shadow-xs" dir="rtl">
      {/* Ticker Bar for Sahifat Al-Naba */}
      {urgentNews && (
        <div className="bg-zinc-900 text-zinc-100 font-medium text-xs md:text-sm px-4 py-1.5 flex items-center justify-between gap-3 overflow-hidden border-b border-zinc-800">
          <div className="flex items-center gap-2 shrink-0 font-bold bg-white text-black px-2.5 py-0.5 rounded-full text-[11px]">
            <Bell className="w-3 h-3" />
            <span>صحيفة النبأ</span>
          </div>
          <div
            onClick={() => onOpenNewsModal(urgentNews)}
            className="truncate flex-1 cursor-pointer hover:underline text-zinc-100 font-semibold"
          >
            {urgentNews.title} — <span className="text-zinc-300 font-normal">{urgentNews.summary}</span>
          </div>
          <span className="text-[11px] text-zinc-400 shrink-0 hidden sm:inline-block font-mono">
            {urgentNews.timestamp}
          </span>
        </div>
      )}

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between gap-4">
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 group text-right focus:outline-none"
          >
            <div className="w-11 h-11 rounded-2xl bg-black flex items-center justify-center shadow-xs text-white group-hover:bg-zinc-800 transition-colors">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight text-black font-serif">
                  غُــــرَبَاء
                </h1>
                <span className="text-[10px] bg-black text-white px-2 py-0.5 rounded-full font-bold">
                  إسلامي آمن
                </span>
              </div>
              <p className="text-[11px] text-zinc-500 -mt-0.5 font-medium">
                تطبيق المحاضرات والإصدارات المصنفة
              </p>
            </div>
          </button>
        </div>

        {/* Global Search Bar */}
        <div className="hidden md:flex items-center flex-1 max-w-md mx-6 relative">
          <Search className="w-4 h-4 text-zinc-400 absolute right-3.5 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث في الإصدارات، المشايخ، أو المواضيع..."
            className="w-full bg-zinc-100 text-black placeholder-zinc-400 text-xs rounded-full py-2 pr-10 pl-4 border border-zinc-300 focus:outline-none focus:border-black focus:bg-white focus:ring-1 focus:ring-black transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute left-3 text-zinc-400 hover:text-black"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Actions & Status Tools */}
        <div className="flex items-center gap-2.5">
          {/* Simulated Offline Mode Badge (only shown when offline mode is active) */}
          {isSimulatedOffline && (
            <button
              onClick={() => setIsSimulatedOffline(false)}
              title="تغيير وضع الاتصال"
              className="flex items-center gap-2 text-xs px-3.5 py-1.5 rounded-full border border-black font-bold bg-black text-white animate-pulse"
            >
              <WifiOff className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">أوفلاين</span>
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-zinc-100 text-black border border-zinc-300 hover:bg-zinc-200"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Navigation Tab Links */}
      <div className="hidden md:block bg-zinc-50 border-t border-zinc-200 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-start gap-1 py-1.5">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-black text-white shadow-xs'
                    : 'text-zinc-600 hover:bg-zinc-200/60 hover:text-black'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.badge !== undefined && Number(item.badge) > 0 && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isActive ? 'bg-white text-black' : 'bg-zinc-200 text-black'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-zinc-200 px-6 py-4 space-y-3">
          {/* Search bar inside mobile drawer */}
          <div className="relative">
            <Search className="w-4 h-4 text-zinc-400 absolute right-3.5 top-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث في الإصدارات والمشايخ..."
              className="w-full bg-zinc-100 text-black placeholder-zinc-400 text-xs rounded-xl py-2 pr-10 pl-4 border border-zinc-300"
            />
          </div>

          <div className="grid grid-cols-1 gap-1.5 pt-2">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-black text-white'
                      : 'text-zinc-700 hover:bg-zinc-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  {item.badge !== undefined && Number(item.badge) > 0 && (
                    <span className="bg-black text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
