import React, { useRef, useState, useEffect } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  Download,
  CheckCircle,
  Sparkles,
  List,
  X,
  User,
} from 'lucide-react';
import { Lecture } from '../types';

interface AudioPlayerProps {
  currentLecture: Lecture | null;
  onClose: () => void;
  isDownloaded: boolean;
  onToggleDownload: (lecture: Lecture) => void;
  onOpenDetailModal: (lecture: Lecture) => void;
  onSummarizeAI?: (lecture: Lecture) => void;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  currentLecture,
  onClose,
  isDownloaded,
  onToggleDownload,
  onOpenDetailModal,
  onSummarizeAI,
}) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [showChapters, setShowChapters] = useState(false);

  useEffect(() => {
    if (audioRef.current && currentLecture) {
      audioRef.current.playbackRate = playbackSpeed;
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  }, [currentLecture]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      setDuration(audioRef.current.duration || 0);
    }
  };

  const skipTime = (seconds: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime += seconds;
    }
  };

  const changeSpeed = () => {
    const speeds = [0.75, 1, 1.25, 1.5, 2];
    const nextIndex = (speeds.indexOf(playbackSpeed) + 1) % speeds.length;
    const newSpeed = speeds[nextIndex];
    setPlaybackSpeed(newSpeed);
    if (audioRef.current) {
      audioRef.current.playbackRate = newSpeed;
    }
  };

  const jumpToChapter = (timeSec: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = timeSec;
      audioRef.current.play();
      setIsPlaying(true);
      setShowChapters(false);
    }
  };

  const formatTime = (timeInSec: number) => {
    if (isNaN(timeInSec)) return '00:00';
    const hrs = Math.floor(timeInSec / 3600);
    const mins = Math.floor((timeInSec % 3600) / 60);
    const secs = Math.floor(timeInSec % 60);

    if (hrs > 0) {
      return `${hrs.toString().padStart(2, '0')}:${mins
        .toString()
        .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (!currentLecture) return null;

  return (
    <div
      className="fixed bottom-[70px] md:bottom-0 left-0 right-0 z-40 bg-black text-white border-t border-zinc-800 shadow-2xl transition-all duration-300"
      dir="rtl"
    >
      <audio
        ref={audioRef}
        src={currentLecture.audioUrl}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => setIsPlaying(false)}
      />

      {/* Chapters Popover */}
      {showChapters && currentLecture.chapters && (
        <div className="max-w-xl mx-auto bg-zinc-900 border border-zinc-800 rounded-t-2xl p-4 shadow-2xl max-h-60 overflow-y-auto mb-1">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-zinc-800">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <List className="w-4 h-4" />
              <span>فهرس الإصدار والمحاور</span>
            </h4>
            <button
              onClick={() => setShowChapters(false)}
              className="text-zinc-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-1">
            {currentLecture.chapters.map((ch, idx) => (
              <button
                key={idx}
                onClick={() => jumpToChapter(ch.timeSec)}
                className="w-full text-right flex items-center justify-between px-3 py-2 rounded-lg text-xs hover:bg-zinc-800 transition-colors text-zinc-200"
              >
                <span className="font-medium truncate">{ch.title}</span>
                <span className="text-zinc-400 font-mono text-[11px] shrink-0 mr-2">
                  {formatTime(ch.timeSec)}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Player Bar */}
      <div className="max-w-7xl mx-auto px-6 py-3">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Lecture Meta */}
          <div className="flex items-center gap-3 w-full md:w-1/3">
            <div
              onClick={() => onOpenDetailModal(currentLecture)}
              className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 cursor-pointer group border border-zinc-800"
            >
              <img
                src={currentLecture.posterUrl}
                alt={currentLecture.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                <Play className="w-5 h-5 text-white" />
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <h3
                onClick={() => onOpenDetailModal(currentLecture)}
                className="text-sm font-bold truncate text-white hover:text-zinc-300 cursor-pointer font-serif"
              >
                {currentLecture.title}
              </h3>
              <div className="flex items-center gap-2 text-xs text-zinc-400 mt-0.5">
                <span className="flex items-center gap-1 font-medium text-white">
                  <User className="w-3 h-3" />
                  {currentLecture.speaker}
                </span>
                <span>•</span>
                <span className="text-[11px] bg-zinc-800 px-2 py-0.2 rounded-full border border-zinc-700">
                  {currentLecture.category}
                </span>
              </div>
            </div>
          </div>

          {/* Central Controls & Seek Bar */}
          <div className="w-full md:w-1/2 flex flex-col items-center gap-1.5">
            <div className="flex items-center gap-4">
              {/* Skip 10s Backward */}
              <button
                onClick={() => skipTime(-10)}
                title="تراجع 10 ثوانٍ"
                className="p-1.5 text-zinc-400 hover:text-white transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              {/* Play / Pause Toggle */}
              <button
                onClick={togglePlay}
                className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-zinc-200 hover:scale-105 transition-all shadow-md font-bold"
              >
                {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current pr-0.5" />}
              </button>

              {/* Skip 10s Forward */}
              <button
                onClick={() => skipTime(10)}
                title="تقديم 10 ثوانٍ"
                className="p-1.5 text-zinc-400 hover:text-white transition-colors"
              >
                <RotateCw className="w-4 h-4" />
              </button>

              {/* Speed Controller */}
              <button
                onClick={changeSpeed}
                title="تغيير سرعة التشغيل"
                className="text-xs font-bold font-mono px-2 py-1 rounded-full bg-zinc-800 text-white border border-zinc-700 hover:bg-zinc-700"
              >
                {playbackSpeed}x
              </button>
            </div>

            {/* Seek Slider */}
            <div className="w-full flex items-center gap-2 text-[11px] font-mono text-zinc-400">
              <span className="w-12 text-left">{formatTime(currentTime)}</span>
              <input
                type="range"
                min="0"
                max={duration || currentLecture.durationSec || 100}
                value={currentTime}
                onChange={handleSeek}
                className="w-full accent-white h-1.5 bg-zinc-800 rounded-lg cursor-pointer"
              />
              <span className="w-12 text-right">
                {formatTime(duration || currentLecture.durationSec)}
              </span>
            </div>
          </div>

          {/* Right Action Tools */}
          <div className="flex items-center justify-end gap-2 w-full md:w-1/3">
            {/* Chapters Toggle */}
            {currentLecture.chapters && currentLecture.chapters.length > 0 && (
              <button
                onClick={() => setShowChapters(!showChapters)}
                title="فهرس المحاور"
                className="p-2 text-xs flex items-center gap-1 rounded-full bg-zinc-800 text-white border border-zinc-700 hover:bg-zinc-700"
              >
                <List className="w-4 h-4" />
                <span className="hidden lg:inline">الفهرس</span>
              </button>
            )}

            {/* AI Summary Request */}
            {onSummarizeAI && (
              <button
                onClick={() => onSummarizeAI(currentLecture)}
                title="طلب ملخص ذكي بالذكاء الاصطناعي"
                className="p-2 text-xs flex items-center gap-1 rounded-full bg-white text-black font-bold hover:bg-zinc-200 shadow-xs"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span className="hidden lg:inline">ملخص ذكي</span>
              </button>
            )}

            {/* Save Offline Download Toggle */}
            <button
              onClick={() => onToggleDownload(currentLecture)}
              title={isDownloaded ? 'المحاضرة محددة كـ محفوظة أوفلاين' : 'تحميل للاستماع بدون إنترنت'}
              className={`p-2 rounded-full text-xs flex items-center gap-1.5 transition-all ${
                isDownloaded
                  ? 'bg-zinc-200 text-black font-bold'
                  : 'bg-zinc-800 text-white border border-zinc-700 hover:bg-zinc-700'
              }`}
            >
              {isDownloaded ? (
                <>
                  <CheckCircle className="w-4 h-4 text-black" />
                  <span className="hidden lg:inline">محفوظة</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span className="hidden lg:inline">تحميل أوفلاين</span>
                </>
              )}
            </button>

            {/* Close Player Bar */}
            <button
              onClick={onClose}
              title="إغلاق المشغل"
              className="p-2 text-zinc-400 hover:text-white rounded-full hover:bg-zinc-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
