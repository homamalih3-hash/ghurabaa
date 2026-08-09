import React, { useState } from 'react';
import {
  X,
  Play,
  Download,
  CheckCircle,
  Bookmark,
  BookmarkCheck,
  User,
  Sparkles,
  List,
  Share2,
  FileText,
  Video,
  Loader2,
} from 'lucide-react';
import { Lecture } from '../types';

interface LectureDetailModalProps {
  lecture: Lecture | null;
  onClose: () => void;
  onPlay: (lecture: Lecture) => void;
  isDownloaded: boolean;
  onToggleDownload: (lecture: Lecture) => void;
  isSaved: boolean;
  onToggleSave: (lectureId: string) => void;
}

export const LectureDetailModal: React.FC<LectureDetailModalProps> = ({
  lecture,
  onClose,
  isDownloaded,
  onToggleDownload,
  isSaved,
  onToggleSave,
  onPlay,
}) => {
  const [aiSummary, setAiSummary] = useState<{ summary: string; keyPoints: string[] } | null>(null);
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!lecture) return null;

  const handleFetchAISummary = async () => {
    setLoadingSummary(true);
    try {
      const res = await fetch('/api/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: lecture.title,
          speaker: lecture.speaker,
          description: lecture.description,
        }),
      });
      const data = await res.json();
      setAiSummary(data);
    } catch (err) {
      console.error(err);
      setAiSummary({
        summary: `اصدار مميز للشيخ ${lecture.speaker} يعنى بشرح ${lecture.category} وتأصيل مسائلها مع أدلة الكتاب والسنة.`,
        keyPoints: [
          'التمسك بالأصول الشرعية الصحيحة.',
          'الرد على الفتن والتساؤلات الفكرية.',
          'تطبيقات عمليّة للتربية الإسلامية السليمة.',
        ],
      });
    } finally {
      setLoadingSummary(false);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs overflow-y-auto" dir="rtl">
      <div className="relative w-full max-w-3xl bg-white border border-zinc-200 text-black rounded-3xl shadow-2xl overflow-hidden my-8">
        {/* Header Poster Container */}
        <div className="relative h-60 sm:h-72 w-full bg-zinc-900">
          <img
            src={lecture.posterUrl}
            alt={lecture.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-transparent" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 left-4 p-2.5 rounded-full bg-black/80 text-white border border-zinc-700 hover:bg-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Category & Format Badges */}
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <span className="bg-black text-white font-bold text-xs px-3.5 py-1 rounded-full shadow-xs">
              {lecture.category}
            </span>
            <span className="bg-white text-black font-mono text-xs px-3 py-1 rounded-full border border-zinc-300 font-bold shadow-xs">
              {lecture.duration}
            </span>
          </div>

          {/* Title inside poster */}
          <div className="absolute bottom-4 right-4 left-4 space-y-1">
            <h2 className="text-xl sm:text-2xl font-bold text-black font-serif leading-snug">
              {lecture.title}
            </h2>
            <p className="text-sm font-bold text-zinc-700 flex items-center gap-1.5">
              <User className="w-4 h-4" />
              <span>الشيخ / {lecture.speaker}</span>
            </p>
          </div>
        </div>

        {/* Modal Body Content */}
        <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
          {/* Main Action Buttons Bar */}
          <div className="flex flex-wrap items-center gap-3 p-3 bg-zinc-100 rounded-2xl border border-zinc-200">
            <button
              onClick={() => {
                onPlay(lecture);
                onClose();
              }}
              className="flex-1 bg-black hover:bg-zinc-800 text-white font-bold text-sm py-2.5 px-4 rounded-full flex items-center justify-center gap-2 shadow-xs transition-all"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>تشغيل الإصدار</span>
            </button>

            <button
              onClick={() => onToggleDownload(lecture)}
              className={`py-2.5 px-4 rounded-full text-xs font-bold flex items-center gap-2 border transition-all ${
                isDownloaded
                  ? 'bg-zinc-900 text-white border-black'
                  : 'bg-white text-black border-zinc-300 hover:bg-zinc-200'
              }`}
            >
              {isDownloaded ? (
                <>
                  <CheckCircle className="w-4 h-4 text-white" />
                  <span>محفوظ بدون إنترنت</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>تحميل أوفلاين</span>
                </>
              )}
            </button>

            <button
              onClick={() => onToggleSave(lecture.id)}
              className="p-2.5 rounded-full bg-white text-black border border-zinc-300 hover:bg-zinc-200"
              title={isSaved ? 'إزالة من المحفوظات' : 'حفظ'}
            >
              {isSaved ? <BookmarkCheck className="w-5 h-5 text-black fill-black" /> : <Bookmark className="w-5 h-5" />}
            </button>

            <button
              onClick={handleShare}
              className="p-2.5 rounded-full bg-white text-black border border-zinc-300 hover:bg-zinc-200 relative"
              title="مشاركة الرابط"
            >
              <Share2 className="w-5 h-5" />
              {copied && (
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs">
                  تم النسخ!
                </span>
              )}
            </button>
          </div>

          {/* Video Embed Section if Video type */}
          {lecture.type === 'video' && lecture.videoEmbedUrl && (
            <div className="space-y-2">
              <h4 className="text-sm font-bold text-black flex items-center gap-2">
                <Video className="w-4 h-4" />
                <span>مشاهدة الإصدار المرئي</span>
              </h4>
              <div className="aspect-video w-full rounded-2xl overflow-hidden border border-zinc-300 bg-black">
                <iframe
                  src={lecture.videoEmbedUrl}
                  title={lecture.title}
                  className="w-full h-full"
                  allowFullScreen
                />
              </div>
            </div>
          )}

          {/* Description */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-black flex items-center gap-2">
              <FileText className="w-4 h-4" />
              <span>عن الإصدار</span>
            </h4>
            <p className="text-sm text-zinc-700 leading-relaxed bg-zinc-50 p-4 rounded-2xl border border-zinc-200">
              {lecture.description}
            </p>
          </div>

          {/* Chapters Timeline */}
          {lecture.chapters && lecture.chapters.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-sm font-bold text-black flex items-center gap-2">
                <List className="w-4 h-4" />
                <span>فهرس المحاور والمواضيع</span>
              </h4>
              <div className="space-y-1.5 bg-zinc-50 p-3 rounded-2xl border border-zinc-200">
                {lecture.chapters.map((ch, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white transition-colors text-xs text-black"
                  >
                    <span className="font-medium">{ch.title}</span>
                    <span className="text-black font-mono bg-zinc-200 px-2 py-0.5 rounded-full border border-zinc-300 font-bold">
                      {Math.floor(ch.timeSec / 3600)}:{Math.floor((ch.timeSec % 3600) / 60)
                        .toString()
                        .padStart(2, '0')}:{(ch.timeSec % 60).toString().padStart(2, '0')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Gemini AI Summary Feature */}
          <div className="bg-zinc-100 p-4 rounded-2xl border border-zinc-300 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-black font-bold text-sm">
                <Sparkles className="w-4 h-4 text-black" />
                <span>الملخص الذكي (Gemini)</span>
              </div>
              <button
                onClick={handleFetchAISummary}
                disabled={loadingSummary}
                className="bg-black hover:bg-zinc-800 text-white font-bold text-xs px-3.5 py-1.5 rounded-full transition-all shadow-xs flex items-center gap-1.5 disabled:opacity-50"
              >
                {loadingSummary ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>جاري التلخيص...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>توليد ملخص الدرس</span>
                  </>
                )}
              </button>
            </div>

            {aiSummary && (
              <div className="space-y-2 pt-2 border-t border-zinc-300 text-xs">
                <p className="text-zinc-800 leading-relaxed font-medium">
                  {aiSummary.summary}
                </p>
                {aiSummary.keyPoints && aiSummary.keyPoints.length > 0 && (
                  <div className="space-y-1 pt-1">
                    <span className="font-bold text-black">أبرز الفوائد والركائز:</span>
                    <ul className="list-disc list-inside space-y-1 text-zinc-700">
                      {aiSummary.keyPoints.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Topic Tags */}
          <div className="flex flex-wrap gap-2 pt-2">
            {lecture.topics.map((topic, i) => (
              <span
                key={i}
                className="bg-zinc-100 text-black text-xs px-3 py-1 rounded-full border border-zinc-300 font-medium"
              >
                #{topic}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
