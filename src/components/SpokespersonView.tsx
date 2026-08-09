import React, { useState } from 'react';
import {
  Megaphone,
  Volume2,
  Tv,
  FileText,
  MessageSquare,
  Play,
  Download,
  Share2,
  Check,
  Calendar,
  Eye,
  Mic,
  ShieldAlert,
} from 'lucide-react';
import { SPOKESPERSON_DATA, SpokespersonStatement } from '../data/mockData';
import { Lecture } from '../types';

interface SpokespersonViewProps {
  onPlayLecture?: (lec: Lecture) => void;
}

export const SpokespersonView: React.FC<SpokespersonViewProps> = ({ onPlayLecture }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<SpokespersonStatement | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [downloadedIds, setDownloadedIds] = useState<string[]>([]);

  const categories = [
    { id: 'all', name: 'جميع الكلمات والبيانات' },
    { id: 'كلمة صوتية', name: 'كلمات صوتية' },
    { id: 'بيان رسمي', name: 'بيانات رسمية' },
    { id: 'كلمة مرئية', name: 'كلمات مرئية' },
    { id: 'تصريح صحفي', name: 'تصريحات صحفية' },
  ];

  const filteredItems = SPOKESPERSON_DATA.filter((item) => {
    if (selectedCategory !== 'all' && item.category !== selectedCategory) {
      return false;
    }
    return true;
  });

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'كلمة صوتية':
        return <Volume2 className="w-4 h-4 text-black" />;
      case 'كلمة مرئية':
        return <Tv className="w-4 h-4 text-black" />;
      case 'بيان رسمي':
        return <FileText className="w-4 h-4 text-black" />;
      case 'تصريح صحفي':
        return <MessageSquare className="w-4 h-4 text-black" />;
      default:
        return <Megaphone className="w-4 h-4 text-black" />;
    }
  };

  const handlePlayAudio = (item: SpokespersonStatement) => {
    if (onPlayLecture && item.audioUrl) {
      const simulatedLecture: Lecture = {
        id: item.id,
        title: item.title,
        speaker: item.spokespersonName,
        speakerTitle: 'المتحدث الرسمي',
        category: 'المتحدث الرسمي',
        topics: ['كلمات رسمية', 'المتحدث الرسمي', 'بيانات'],
        type: item.category === 'كلمة مرئية' ? 'video' : 'audio',
        duration: item.duration || '35:00',
        durationSec: 2100,
        fileSize: item.fileSize || '35 ميجابايت',
        audioUrl: item.audioUrl,
        posterUrl: item.imageUrl,
        description: item.description,
        publishDate: item.publishDate,
        playsCount: item.viewsCount,
      };
      onPlayLecture(simulatedLecture);
    }
  };

  const handleDownload = (item: SpokespersonStatement) => {
    const link = document.createElement('a');
    link.href = item.audioUrl || item.imageUrl;
    link.download = `${item.title}.jpg`;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    if (!downloadedIds.includes(item.id)) {
      setDownloadedIds([...downloadedIds, item.id]);
    }
  };

  const handleShare = (item: SpokespersonStatement) => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-8" dir="rtl">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-200 pb-6">
        <div>
          <h2 className="text-2xl font-bold text-black font-serif flex items-center gap-2">
            <Megaphone className="w-7 h-7 text-black" />
            <span>المتحدث الرسمي</span>
          </h2>
          <p className="text-xs text-zinc-500 mt-1 font-medium">
            الكلمات الصوتية والمرئية والبيانات الرسمية والتصريحات الصادرة عن المتحدث الرسمي
          </p>
        </div>

        <div className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-2xl text-xs font-bold border border-zinc-800 shadow-xs">
          <Mic className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span>المنبر الإعلامي الرسمي</span>
        </div>
      </div>

      {/* Categories Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-zinc-200 shadow-xs">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all border flex items-center gap-1.5 ${
                selectedCategory === cat.id
                  ? 'bg-black text-white border-black shadow-xs'
                  : 'bg-zinc-100 text-black border-zinc-300 hover:bg-zinc-200'
              }`}
            >
              {cat.id !== 'all' && getCategoryIcon(cat.id)}
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        <div className="text-xs text-zinc-500 font-bold">
          المعروض: {filteredItems.length} بيان وكلمة
        </div>
      </div>

      {/* Featured Item Banner */}
      {filteredItems.length > 0 && (
        <div className="bg-zinc-900 text-white rounded-3xl p-6 md:p-8 border border-zinc-800 shadow-lg relative overflow-hidden flex flex-col md:flex-row gap-6 items-center">
          <div className="w-full md:w-1/3 aspect-video md:aspect-square rounded-2xl overflow-hidden relative shrink-0">
            <img
              src={filteredItems[0].imageUrl}
              alt={filteredItems[0].title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
            <span className="absolute top-3 right-3 bg-white text-black text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
              {getCategoryIcon(filteredItems[0].category)}
              <span>{filteredItems[0].category}</span>
            </span>
          </div>

          <div className="space-y-4 flex-1">
            <div className="flex items-center gap-3 text-xs text-zinc-400 font-mono">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>{filteredItems[0].publishDate}</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" />
                <span>{filteredItems[0].viewsCount.toLocaleString('ar-EG')} مشاهدة</span>
              </span>
            </div>

            <h3 className="text-xl md:text-2xl font-bold font-serif leading-snug">
              {filteredItems[0].title}
            </h3>

            <p className="text-xs md:text-sm text-zinc-300 line-clamp-3 leading-relaxed">
              {filteredItems[0].description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {filteredItems[0].audioUrl && (
                <button
                  onClick={() => handlePlayAudio(filteredItems[0])}
                  className="bg-white hover:bg-zinc-100 text-black font-bold px-5 py-2.5 rounded-full text-xs flex items-center gap-2 shadow-xs transition-all"
                >
                  <Play className="w-4 h-4 fill-black" />
                  <span>الاستماع للكلمة الصوتية</span>
                </button>
              )}

              <button
                onClick={() => setSelectedItem(filteredItems[0])}
                className="bg-zinc-800 hover:bg-zinc-700 text-white font-bold px-5 py-2.5 rounded-full text-xs flex items-center gap-2 transition-all border border-zinc-700"
              >
                <FileText className="w-4 h-4" />
                <span>قراءة النص الكامل للبيان</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Grid of Statements */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => {
          const isDownloaded = downloadedIds.includes(item.id);
          return (
            <div
              key={item.id}
              className="bg-white border border-zinc-200 rounded-3xl overflow-hidden hover:border-black transition-all group flex flex-col justify-between shadow-xs hover:shadow-md"
            >
              <div
                onClick={() => setSelectedItem(item)}
                className="relative aspect-video overflow-hidden cursor-pointer bg-zinc-100"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute top-3 right-3 bg-black/90 text-white text-[10px] font-bold px-2.5 py-1 rounded-full border border-zinc-700 backdrop-blur-xs flex items-center gap-1">
                  {getCategoryIcon(item.category)}
                  <span>{item.category}</span>
                </span>
                {item.duration && (
                  <span className="absolute bottom-3 right-3 bg-white/90 text-black text-[10px] font-bold px-2 py-0.5 rounded-full font-mono">
                    {item.duration}
                  </span>
                )}
              </div>

              <div className="p-5 space-y-2">
                <div className="flex items-center justify-between text-[10px] text-zinc-500 font-medium">
                  <span className="bg-zinc-100 text-black font-bold px-2.5 py-0.5 rounded-full border border-zinc-200">
                    {item.spokespersonName}
                  </span>
                  <span className="flex items-center gap-1 font-mono">
                    <Calendar className="w-3 h-3" />
                    <span>{item.publishDate}</span>
                  </span>
                </div>

                <h3
                  onClick={() => setSelectedItem(item)}
                  className="text-base font-bold text-black hover:text-zinc-600 cursor-pointer line-clamp-2 font-serif leading-snug"
                >
                  {item.title}
                </h3>
                <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="p-4 pt-0 flex items-center justify-between gap-2 border-t border-zinc-100 mt-2">
                {item.audioUrl ? (
                  <button
                    onClick={() => handlePlayAudio(item)}
                    className="flex-1 bg-black hover:bg-zinc-800 text-white font-bold text-xs py-2 px-3 rounded-full flex items-center justify-center gap-1.5 transition-all shadow-xs"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>تشغيل</span>
                  </button>
                ) : (
                  <button
                    onClick={() => setSelectedItem(item)}
                    className="flex-1 bg-zinc-100 hover:bg-zinc-200 text-black font-bold text-xs py-2 px-3 rounded-full flex items-center justify-center gap-1.5 transition-all border border-zinc-300"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>قراءة البيان</span>
                  </button>
                )}

                <button
                  onClick={() => handleDownload(item)}
                  className={`p-2 rounded-full border transition-all ${
                    isDownloaded
                      ? 'bg-zinc-200 text-black border-zinc-400'
                      : 'bg-zinc-100 text-black border-zinc-300 hover:bg-zinc-200'
                  }`}
                  title="تحميل"
                >
                  {isDownloaded ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4" />}
                </button>

                <button
                  onClick={() => handleShare(item)}
                  className="p-2 rounded-full bg-zinc-100 text-black hover:bg-zinc-200 relative border border-zinc-300"
                  title="مشاركة"
                >
                  <Share2 className="w-4 h-4" />
                  {copiedId === item.id && (
                    <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs">
                      تم!
                    </span>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Item Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs" dir="rtl">
          <div className="relative max-w-2xl w-full bg-white border border-zinc-200 rounded-3xl p-6 shadow-2xl space-y-5 text-black max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 left-4 p-2 rounded-full bg-zinc-100 text-black hover:bg-zinc-200 font-bold"
            >
              ✕
            </button>

            <div className="flex items-center gap-2 text-xs font-bold text-zinc-500">
              <span className="bg-black text-white px-3 py-1 rounded-full flex items-center gap-1">
                {getCategoryIcon(selectedItem.category)}
                <span>{selectedItem.category}</span>
              </span>
              <span>{selectedItem.publishDate}</span>
            </div>

            <h3 className="text-xl font-bold font-serif leading-snug">{selectedItem.title}</h3>

            <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-2xl text-xs text-zinc-700 space-y-2">
              <div className="flex items-center gap-2 font-bold text-black">
                <ShieldAlert className="w-4 h-4 text-amber-600" />
                <span>نص البيان الرسمي الصادر عن المتحدث الرسمي:</span>
              </div>
              <p className="leading-relaxed whitespace-pre-line font-serif text-sm">
                {selectedItem.fullText}
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-zinc-100">
              {selectedItem.audioUrl && (
                <button
                  onClick={() => {
                    handlePlayAudio(selectedItem);
                    setSelectedItem(null);
                  }}
                  className="bg-black text-white font-bold px-5 py-2.5 rounded-full flex items-center gap-2 text-xs shadow-xs hover:bg-zinc-800"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>الاستماع للصوتيات</span>
                </button>
              )}

              <button
                onClick={() => handleDownload(selectedItem)}
                className="bg-zinc-100 hover:bg-zinc-200 text-black font-bold px-4 py-2.5 rounded-full flex items-center gap-2 text-xs border border-zinc-300"
              >
                <Download className="w-4 h-4" />
                <span>تحميل البيان</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
