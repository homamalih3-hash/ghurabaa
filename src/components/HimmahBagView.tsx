import React, { useState } from 'react';
import {
  Briefcase,
  Download,
  Share2,
  Check,
  BookOpen,
  FileText,
  Image as ImageIcon,
  Calendar,
  HardDrive,
  Sparkles,
} from 'lucide-react';
import { HIMMAH_BAG_DATA, HimmahBagItem } from '../data/mockData';

export const HimmahBagView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<HimmahBagItem | null>(null);
  const [downloadedIds, setDownloadedIds] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = [
    { id: 'all', name: 'جميع المواد' },
    { id: 'العقيدة والتوحيد', name: 'العقيدة والتوحيد' },
    { id: 'الفقه والأحكام', name: 'الفقه والأحكام' },
    { id: 'التفسير وعلوم القرآن', name: 'التفسير وعلوم القرآن' },
    { id: 'السيرة النبوية والتاريخ', name: 'السيرة النبوية والتاريخ' },
    { id: 'الرقائق وأعمال القلوب', name: 'الرقائق وأعمال القلوب' },
    { id: 'الفتاوى والمسائل المعاصرة', name: 'الفتاوى والمسائل المعاصرة' },
  ];

  const filteredItems = HIMMAH_BAG_DATA.filter((item) => {
    if (selectedCategory !== 'all' && item.category !== selectedCategory) {
      return false;
    }
    return true;
  });

  const getItemIcon = (cat: string) => {
    switch (cat) {
      case 'مطويات وكتيبات':
        return <FileText className="w-4 h-4 text-black" />;
      case 'إنفوجرافيك دعوي':
        return <Sparkles className="w-4 h-4 text-black" />;
      case 'بطاقات إيمانية':
        return <ImageIcon className="w-4 h-4 text-black" />;
      case 'كتب علمية PDF':
        return <BookOpen className="w-4 h-4 text-black" />;
      default:
        return <Briefcase className="w-4 h-4 text-black" />;
    }
  };

  const handleDownload = (item: HimmahBagItem) => {
    const link = document.createElement('a');
    link.href = item.imageUrl;
    link.download = `${item.title}.jpg`;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    if (!downloadedIds.includes(item.id)) {
      setDownloadedIds([...downloadedIds, item.id]);
    }
  };

  const handleShare = (item: HimmahBagItem) => {
    navigator.clipboard.writeText(item.imageUrl);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-8" dir="rtl">
      {/* Title & Description */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-200 pb-6">
        <div>
          <h2 className="text-2xl font-bold text-black font-serif flex items-center gap-2">
            <Briefcase className="w-7 h-7 text-black" />
            <span>حقيبة المسلم - مكتبة الهمة</span>
          </h2>
          <p className="text-xs text-zinc-500 mt-1 font-medium">
            المطويات الدعوية، الإنفوجرافيك التعليمي، والكتب العلمية والبطاقات عالية الدقة جاهزة للتحميل
          </p>
        </div>

        <div className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-2xl text-xs font-bold border border-zinc-800 shadow-xs">
          <BookOpen className="w-4 h-4" />
          <span>إصدارات مكتبة الهمة الرقمية</span>
        </div>
      </div>

      {/* Category Chips Bar */}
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
              {cat.id !== 'all' && getItemIcon(cat.id)}
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        <div className="text-xs text-zinc-500 font-bold">
          المعروض: {filteredItems.length} إصدار
        </div>
      </div>

      {/* Bag Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredItems.map((item) => {
          const isDownloaded = downloadedIds.includes(item.id);
          return (
            <div
              key={item.id}
              className="bg-white border border-zinc-200 rounded-3xl overflow-hidden hover:border-black transition-all group flex flex-col justify-between shadow-xs hover:shadow-md"
            >
              <div
                onClick={() => setSelectedItem(item)}
                className="relative aspect-square overflow-hidden cursor-pointer bg-zinc-100"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90" />
                <span className="absolute top-3 right-3 bg-black/90 text-white text-[10px] font-bold px-2.5 py-1 rounded-full border border-zinc-700 backdrop-blur-xs flex items-center gap-1">
                  {getItemIcon(item.category)}
                  <span>مكتبة الهمة</span>
                </span>
                <span className="absolute bottom-3 right-3 bg-white/90 text-black text-[10px] font-bold px-2 py-0.5 rounded-full font-mono">
                  {item.fileSize}
                </span>
              </div>

              <div className="p-4 space-y-2">
                <div className="flex items-center justify-between text-[10px] text-zinc-500 font-medium">
                  <span className="bg-zinc-100 text-black font-bold px-2 py-0.5 rounded-full border border-zinc-200">
                    {item.category}
                  </span>
                  <span className="flex items-center gap-1 font-mono">
                    <Calendar className="w-3 h-3" />
                    <span>{item.publishDate}</span>
                  </span>
                </div>

                <h3
                  onClick={() => setSelectedItem(item)}
                  className="text-sm font-bold text-black hover:text-zinc-600 cursor-pointer line-clamp-2 font-serif leading-snug"
                >
                  {item.title}
                </h3>
                <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-1 pt-1">
                  {item.tags.map((t, i) => (
                    <span
                      key={i}
                      className="text-[10px] text-black bg-zinc-100 px-2 py-0.5 rounded-full border border-zinc-300 font-medium"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 pt-0 flex items-center justify-between gap-2 border-t border-zinc-100 mt-2">
                <button
                  onClick={() => handleDownload(item)}
                  className={`flex-1 font-bold text-xs py-2 px-3 rounded-full flex items-center justify-center gap-1.5 transition-all ${
                    isDownloaded
                      ? 'bg-zinc-200 text-black border border-zinc-400 font-bold'
                      : 'bg-black hover:bg-zinc-800 text-white shadow-xs'
                  }`}
                >
                  {isDownloaded ? (
                    <>
                      <Check className="w-4 h-4 text-black" />
                      <span>تم التحميل</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      <span>تحميل المادة</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => handleShare(item)}
                  className="p-2 rounded-full bg-zinc-100 text-black hover:bg-zinc-200 relative border border-zinc-300"
                  title="نسخ الرابط"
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

      {/* Item Modal Lightbox */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs" dir="rtl">
          <div className="relative max-w-3xl w-full bg-white border border-zinc-200 rounded-3xl p-6 shadow-2xl space-y-4 text-black">
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 left-4 p-2 rounded-full bg-zinc-100 text-black hover:bg-zinc-200 font-bold"
            >
              ✕
            </button>

            <div className="rounded-2xl overflow-hidden max-h-[60vh] bg-black flex items-center justify-center relative">
              <img
                src={selectedItem.imageUrl}
                alt={selectedItem.title}
                className="max-h-[60vh] object-contain"
              />
              <span className="absolute top-3 right-3 bg-black/80 text-white text-xs font-bold px-3 py-1 rounded-full border border-zinc-700">
                مكتبة الهمة - {selectedItem.category}
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs">
                <span className="bg-black text-white font-bold px-2.5 py-0.5 rounded-full">
                  {selectedItem.category}
                </span>
                <span className="text-zinc-500 font-mono">{selectedItem.publishDate}</span>
              </div>
              <h3 className="text-xl font-bold text-black font-serif">{selectedItem.title}</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">{selectedItem.description}</p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-zinc-100">
              <span className="text-xs text-zinc-500 font-mono flex items-center gap-1">
                <HardDrive className="w-4 h-4" />
                <span>حجم الملف: {selectedItem.fileSize}</span>
              </span>
              <button
                onClick={() => handleDownload(selectedItem)}
                className="bg-black text-white font-bold px-5 py-2.5 rounded-full flex items-center gap-2 text-xs shadow-xs hover:bg-zinc-800"
              >
                <Download className="w-4 h-4" />
                <span>تحميل المادة بملف HD</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
