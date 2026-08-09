import React, { useState } from 'react';
import {
  Building2,
  Download,
  Share2,
  Check,
  Tv,
  Volume2,
  BookOpen,
  Film,
  Shield,
  Layers,
  Calendar,
  HardDrive,
  Play,
  Upload,
} from 'lucide-react';
import { MEDIA_SECTIONS, MEDIA_FOUNDATIONS_DATA, MediaItem } from '../data/mockData';
import { AdvancedVideoPlayer } from './AdvancedVideoPlayer';

interface GalleryViewProps {
  // kept for props compatibility
  photos?: any[];
}

export const GalleryView: React.FC<GalleryViewProps> = () => {
  const [activeSectionId, setActiveSectionId] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);
  const [downloadedIds, setDownloadedIds] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredItems = MEDIA_FOUNDATIONS_DATA.filter((item) => {
    if (activeSectionId !== 'all' && item.sectionId !== activeSectionId) {
      return false;
    }
    return true;
  });

  const getSectionIcon = (sectionId: string) => {
    switch (sectionId) {
      case 'furqan':
        return <Tv className="w-5 h-5" />;
      case 'ajnad':
        return <Volume2 className="w-5 h-5" />;
      case 'himmah':
        return <BookOpen className="w-5 h-5" />;
      case 'hayat':
        return <Film className="w-5 h-5" />;
      case 'shield':
        return <Shield className="w-5 h-5" />;
      default:
        return <Building2 className="w-5 h-5" />;
    }
  };

  const handleDownload = (item: MediaItem) => {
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

  const handleShare = (item: MediaItem) => {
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
            <Building2 className="w-7 h-7 text-black" />
            <span>المؤسسات الإعلامية</span>
          </h2>
          <p className="text-xs text-zinc-500 mt-1 font-medium">
            تصفح واستعراض كافة إنتاجات وإصدارات المؤسسات الإعلامية (الفرقان، أجناد، مركز الحياة، والدرع السني)
          </p>
        </div>

        <div className="flex items-center gap-2 bg-zinc-100 text-black px-4 py-2 rounded-2xl text-xs font-bold border border-zinc-300">
          <Layers className="w-4 h-4 text-black" />
          <span>4 مؤسسات إعلامية متخصصة</span>
        </div>
      </div>

      {/* 4 Main Sections Cards Navigation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {MEDIA_SECTIONS.map((sec, idx) => {
          const isActive = activeSectionId === sec.id;
          const itemsCount = MEDIA_FOUNDATIONS_DATA.filter((i) => i.sectionId === sec.id).length;

          return (
            <button
              key={sec.id}
              onClick={() => setActiveSectionId(sec.id)}
              className={`p-5 rounded-3xl border text-right transition-all flex flex-col justify-between space-y-3 relative overflow-hidden group ${
                isActive
                  ? 'bg-black text-white border-black shadow-md'
                  : 'bg-white text-black border-zinc-200 hover:border-black hover:bg-zinc-50 shadow-xs'
              }`}
            >
              <div className="flex items-center justify-between">
                <div
                  className={`p-2.5 rounded-2xl font-bold ${
                    isActive ? 'bg-zinc-800 text-white' : 'bg-zinc-100 text-black'
                  }`}
                >
                  {getSectionIcon(sec.id)}
                </div>
                <span
                  className={`text-[10px] font-bold px-2.5 py-1 rounded-full font-mono ${
                    isActive ? 'bg-white text-black' : 'bg-zinc-100 text-black border border-zinc-300'
                  }`}
                >
                  القسم {idx + 1}
                </span>
              </div>

              <div>
                <h3 className="text-base font-bold font-serif leading-snug">{sec.name}</h3>
                <p
                  className={`text-[11px] mt-1 line-clamp-2 ${
                    isActive ? 'text-zinc-300' : 'text-zinc-500'
                  }`}
                >
                  {sec.subtitle}
                </p>
              </div>

              <div className="pt-2 border-t border-zinc-200/20 flex items-center justify-between text-[11px] font-medium">
                <span>إجمالي المواد:</span>
                <span className="font-mono font-bold">{itemsCount} إصدارات</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Filter Chips Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-zinc-200 shadow-xs">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActiveSectionId('all')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all border ${
              activeSectionId === 'all'
                ? 'bg-black text-white border-black shadow-xs'
                : 'bg-zinc-100 text-black border-zinc-300 hover:bg-zinc-200'
            }`}
          >
            عرض كافة الأقسام ({MEDIA_FOUNDATIONS_DATA.length})
          </button>

          {MEDIA_SECTIONS.map((sec) => (
            <button
              key={sec.id}
              onClick={() => setActiveSectionId(sec.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all border flex items-center gap-1.5 ${
                activeSectionId === sec.id
                  ? 'bg-black text-white border-black shadow-xs'
                  : 'bg-white text-black border-zinc-300 hover:bg-zinc-100'
              }`}
            >
              {getSectionIcon(sec.id)}
              <span>{sec.name}</span>
            </button>
          ))}
        </div>

        <div className="text-xs text-zinc-500 font-bold">
          المعروض: {filteredItems.length} إصدار
        </div>
      </div>

      {/* Empty State if section has no items */}
      {filteredItems.length === 0 && (
        <div className="bg-white border border-zinc-200 rounded-3xl p-12 text-center space-y-4 shadow-xs">
          <div className="w-16 h-16 bg-zinc-100 rounded-full flex items-center justify-center mx-auto text-zinc-400">
            <Shield className="w-8 h-8 text-black" />
          </div>
          <h3 className="text-lg font-bold text-black font-serif">لا توجد مواد أو مقاطع مرئية حالياً</h3>
          <p className="text-xs text-zinc-500 max-w-md mx-auto leading-relaxed">
            تم تفريغ وحذف جميع المقاطع والإصدارات من المؤسسات الإعلامية (بما فيها مؤسسة الدرع السني) بنجاح بناءً على طلبك.
          </p>
        </div>
      )}

      {/* Media Items Grid */}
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
                className="relative aspect-video overflow-hidden cursor-pointer bg-zinc-900 group"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="p-4 rounded-full bg-white/90 text-black group-hover:scale-110 transition-transform shadow-xl">
                    <Play className="w-6 h-6 fill-black translate-x-0.5" />
                  </div>
                </div>

                <span className="absolute top-3 right-3 bg-black/90 text-white text-[10px] font-bold px-2.5 py-1 rounded-full border border-zinc-700 backdrop-blur-xs flex items-center gap-1">
                  {getSectionIcon(item.sectionId)}
                  <span>{item.sectionName}</span>
                </span>
                
                <span className="absolute bottom-3 left-3 bg-black/90 text-emerald-400 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-zinc-800 font-mono">
                  {item.duration || '06:26'}
                </span>

                <span className="absolute bottom-3 right-3 bg-white/90 text-black text-[10px] font-bold px-2 py-0.5 rounded-full font-mono">
                  {item.fileSize}
                </span>
              </div>

              <div className="p-4 space-y-2">
                <div className="flex items-center justify-between text-[10px] text-zinc-500 font-medium">
                  <span className="bg-black text-white font-bold px-2.5 py-0.5 rounded-full">
                    {item.category}
                  </span>
                  <span className="flex items-center gap-1 font-mono font-bold">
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
                <p className="text-xs text-zinc-600 line-clamp-3 leading-relaxed">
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
                  onClick={() => setSelectedItem(item)}
                  className="flex-1 font-bold text-xs py-2.5 px-4 rounded-full bg-black hover:bg-zinc-800 text-white shadow-xs flex items-center justify-center gap-2"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>مشاهدة الإصدار بجميع الجودات</span>
                </button>

                <button
                  onClick={() => handleDownload(item)}
                  className={`p-2.5 rounded-full border ${
                    isDownloaded
                      ? 'bg-zinc-200 text-black border-zinc-400'
                      : 'bg-zinc-100 text-black hover:bg-zinc-200 border-zinc-300'
                  }`}
                  title="تحميل"
                >
                  <Download className="w-4 h-4" />
                </button>

                <button
                  onClick={() => handleShare(item)}
                  className="p-2.5 rounded-full bg-zinc-100 text-black hover:bg-zinc-200 relative border border-zinc-300"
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

      {/* Item Modal - Advanced Video Player Integration */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md" dir="rtl">
          <div className="relative max-w-4xl w-full bg-zinc-950 border border-zinc-800 rounded-3xl p-4 md:p-6 shadow-2xl space-y-4 text-white">
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 left-4 z-30 p-2 rounded-full bg-zinc-800 text-white hover:bg-zinc-700 font-bold"
            >
              ✕
            </button>

            {/* Custom High Quality Video Player */}
            <AdvancedVideoPlayer
              title={selectedItem.title}
              subtitle={`${selectedItem.sectionName} - ${selectedItem.publishDate}`}
              posterUrl={selectedItem.imageUrl}
              sources={selectedItem.sources}
            />

            <div className="space-y-2 pt-2">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="bg-white text-black font-bold px-2.5 py-0.5 rounded-full">
                  {selectedItem.category}
                </span>
                <span className="text-zinc-400 font-mono">{selectedItem.publishDate}</span>
                <span className="text-emerald-400 font-mono border border-emerald-500/30 px-2 py-0.5 rounded-full bg-emerald-500/10">
                  يدعم جودات 1080p, 720p, 480p, 360p
                </span>
              </div>
              <h3 className="text-lg md:text-xl font-bold text-white font-serif">{selectedItem.title}</h3>
              <p className="text-xs md:text-sm text-zinc-300 leading-relaxed">{selectedItem.description}</p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-zinc-800 text-xs">
              <span className="text-zinc-400 font-mono flex items-center gap-1">
                <HardDrive className="w-4 h-4 text-zinc-300" />
                <span>حجم الملف: {selectedItem.fileSize}</span>
              </span>
              <button
                onClick={() => handleDownload(selectedItem)}
                className="bg-white text-black font-bold px-5 py-2 rounded-full flex items-center gap-2 text-xs shadow-xs hover:bg-zinc-200"
              >
                <Download className="w-4 h-4" />
                <span>تحميل الاصدار</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

