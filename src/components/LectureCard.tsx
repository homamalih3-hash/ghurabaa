import React from 'react';
import {
  Play,
  Clock,
  Download,
  CheckCircle,
  Bookmark,
  BookmarkCheck,
  User,
  Sparkles,
  Volume2,
  Video,
} from 'lucide-react';
import { Lecture } from '../types';

interface LectureCardProps {
  lecture: Lecture;
  onPlay: (lecture: Lecture) => void;
  onOpenDetail: (lecture: Lecture) => void;
  isDownloaded: boolean;
  onToggleDownload: (lecture: Lecture) => void;
  isSaved: boolean;
  onToggleSave: (lectureId: string) => void;
  onSummarizeAI?: (lecture: Lecture) => void;
}

export const LectureCard: React.FC<LectureCardProps> = ({
  lecture,
  onPlay,
  onOpenDetail,
  isDownloaded,
  onToggleDownload,
  isSaved,
  onToggleSave,
  onSummarizeAI,
}) => {
  return (
    <div
      className="bg-white hover:bg-zinc-50 border border-zinc-200 hover:border-black rounded-2xl p-4 transition-all duration-300 flex flex-col justify-between group shadow-xs"
      dir="rtl"
    >
      <div>
        {/* Poster Image with Overlay Tags */}
        <div className="relative rounded-xl overflow-hidden mb-3 aspect-video bg-zinc-100">
          <img
            src={lecture.posterUrl}
            alt={lecture.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

          {/* Type Badge & Duration */}
          <div className="absolute top-3 right-3 flex items-center gap-1.5">
            <span className="bg-black/90 text-white font-bold text-[11px] px-2.5 py-1 rounded-full border border-white/20 flex items-center gap-1 backdrop-blur-xs">
              {lecture.type === 'video' ? (
                <>
                  <Video className="w-3 h-3 text-white" />
                  <span>مرئي</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3 h-3 text-white" />
                  <span>صوتي</span>
                </>
              )}
            </span>
          </div>

          <div className="absolute top-3 left-3">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleSave(lecture.id);
              }}
              title={isSaved ? 'إزالة من المحفوظات' : 'حفظ الإصدار'}
              className="p-1.5 rounded-full bg-white text-black border border-zinc-200 hover:bg-zinc-100 transition-colors shadow-xs"
            >
              {isSaved ? <BookmarkCheck className="w-4 h-4 text-black fill-black" /> : <Bookmark className="w-4 h-4 text-black" />}
            </button>
          </div>

          {/* Bottom Info Bar inside image */}
          <div className="absolute bottom-2 right-2 left-2 flex items-center justify-between text-[11px] text-white">
            <span className="flex items-center gap-1 bg-black/70 px-2 py-0.5 rounded-full font-mono backdrop-blur-xs">
              <Clock className="w-3 h-3 text-zinc-300" />
              {lecture.duration}
            </span>
            <span className="bg-black/70 px-2 py-0.5 rounded-full text-zinc-200 font-semibold backdrop-blur-xs">
              {lecture.fileSize}
            </span>
          </div>
        </div>

        {/* Title & Category */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-black bg-zinc-100 px-2.5 py-0.5 rounded-full border border-zinc-200">
              {lecture.category}
            </span>
            {lecture.isBreaking && (
              <span className="text-[10px] font-bold text-white bg-black px-2 py-0.5 rounded-full border border-black animate-pulse">
                جديد وحصري
              </span>
            )}
          </div>

          <h3
            onClick={() => onOpenDetail(lecture)}
            className="text-base font-bold text-black hover:text-zinc-600 transition-colors cursor-pointer line-clamp-2 leading-snug font-serif"
          >
            {lecture.title}
          </h3>

          <p className="text-xs text-zinc-700 font-medium flex items-center gap-1">
            <User className="w-3.5 h-3.5" />
            <span>{lecture.speaker}</span>
          </p>

          <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed pt-1">
            {lecture.description}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-4 mt-3 border-t border-zinc-100 flex items-center justify-between gap-2">
        <button
          onClick={() => onPlay(lecture)}
          className="flex-1 bg-black hover:bg-zinc-800 text-white font-bold text-xs py-2 px-4 rounded-full flex items-center justify-center gap-1.5 shadow-xs transition-all"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>تشغيل</span>
        </button>

        <button
          onClick={() => onToggleDownload(lecture)}
          title={isDownloaded ? 'محفوظة في الأوفلاين' : 'تحميل للاستماع بدون إنترنت'}
          className={`p-2 rounded-full text-xs flex items-center justify-center border transition-all ${
            isDownloaded
              ? 'bg-zinc-200 border-zinc-400 text-black font-bold'
              : 'bg-zinc-100 border-zinc-200 text-black hover:bg-zinc-200'
          }`}
        >
          {isDownloaded ? <CheckCircle className="w-4 h-4 text-black" /> : <Download className="w-4 h-4" />}
        </button>

        {onSummarizeAI && (
          <button
            onClick={() => onSummarizeAI(lecture)}
            title="ملخص بالذكاء الاصطناعي"
            className="p-2 rounded-full text-xs bg-zinc-100 border border-zinc-300 text-black hover:bg-black hover:text-white transition-colors"
          >
            <Sparkles className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
