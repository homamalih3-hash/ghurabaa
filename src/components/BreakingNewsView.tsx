import React, { useState } from 'react';
import { Bell, Clock, Share2, X } from 'lucide-react';
import { NewsAlert } from '../types';

interface BreakingNewsViewProps {
  newsList: NewsAlert[];
  selectedNewsModal: NewsAlert | null;
  onCloseModal: () => void;
  onOpenModal: (news: NewsAlert) => void;
}

export const BreakingNewsView: React.FC<BreakingNewsViewProps> = ({
  newsList,
  selectedNewsModal,
  onCloseModal,
  onOpenModal,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleShare = (news: NewsAlert) => {
    navigator.clipboard.writeText(`${news.title}\n${news.summary}`);
    setCopiedId(news.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-black font-serif flex items-center gap-2">
            <Bell className="w-6 h-6 text-black" />
            <span>صحيفة النبأ — الأعداد والتقارير المباشرة</span>
          </h2>
          <p className="text-xs text-zinc-500 mt-1 font-medium">
            تغطية شاملة، تقارير منهجية، ومقالات إسلامية موثوقة صاردة عن صحيفة النبأ
          </p>
        </div>
        <span className="bg-black text-white border border-black text-xs font-bold px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-white animate-ping" />
          <span>صحيفة النبأ الرسمية</span>
        </span>
      </div>

      {/* News Feed Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {newsList.map((news) => (
          <div
            key={news.id}
            className="p-5 rounded-3xl border border-zinc-200 bg-white hover:border-black transition-all duration-300 flex flex-col justify-between shadow-xs"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold px-3 py-0.5 rounded-full bg-black text-white">
                  {news.category}
                </span>
                <span className="text-[11px] font-mono text-zinc-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {news.timestamp}
                </span>
              </div>

              <h3
                onClick={() => onOpenModal(news)}
                className="text-lg font-bold text-black hover:text-zinc-600 cursor-pointer transition-colors leading-snug font-serif"
              >
                {news.title}
              </h3>

              <p className="text-xs text-zinc-600 leading-relaxed">
                {news.summary}
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-zinc-100 flex items-center justify-between text-xs">
              <span className="text-zinc-500 font-medium">المصدر: {news.source}</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleShare(news)}
                  className="p-2 rounded-full bg-zinc-100 text-black hover:bg-zinc-200 relative border border-zinc-200"
                  title="مشاركة الخبر"
                >
                  <Share2 className="w-4 h-4" />
                  {copiedId === news.id && (
                    <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs">
                      تم!
                    </span>
                  )}
                </button>
                <button
                  onClick={() => onOpenModal(news)}
                  className="bg-black hover:bg-zinc-800 text-white font-bold px-4 py-1.5 rounded-full transition-all text-xs"
                >
                  قراءة التقرير
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {selectedNewsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs" dir="rtl">
          <div className="relative w-full max-w-xl bg-white border border-zinc-200 text-black rounded-3xl p-6 shadow-2xl space-y-4">
            <button
              onClick={onCloseModal}
              className="absolute top-4 left-4 p-2 rounded-full bg-zinc-100 text-black hover:bg-zinc-200"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              <span className="bg-black text-white font-bold text-xs px-3 py-1 rounded-full">
                {selectedNewsModal.category}
              </span>
              <span className="text-xs text-zinc-500 font-mono">
                {selectedNewsModal.timestamp}
              </span>
            </div>

            <h3 className="text-xl font-bold text-black font-serif leading-snug">
              {selectedNewsModal.title}
            </h3>

            <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 text-sm leading-relaxed text-zinc-800">
              {selectedNewsModal.fullContent}
            </div>

            <div className="flex items-center justify-between text-xs text-zinc-500 pt-2 border-t border-zinc-100">
              <span>المصدر: {selectedNewsModal.source}</span>
              <button
                onClick={onCloseModal}
                className="bg-black text-white font-bold px-5 py-2 rounded-full text-xs"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
