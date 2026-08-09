import React, { useState } from 'react';
import {
  BookOpen,
  Volume2,
  Video,
} from 'lucide-react';
import { Category, Lecture } from '../types';
import { LectureCard } from './LectureCard';

interface LibraryViewProps {
  categories: Category[];
  lectures: Lecture[];
  onPlayLecture: (lecture: Lecture) => void;
  onOpenDetailModal: (lecture: Lecture) => void;
  downloadedIds: string[];
  onToggleDownload: (lecture: Lecture) => void;
  savedIds: string[];
  onToggleSave: (lectureId: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onSummarizeAI?: (lecture: Lecture) => void;
}

export const LibraryView: React.FC<LibraryViewProps> = ({
  categories,
  lectures,
  onPlayLecture,
  onOpenDetailModal,
  downloadedIds,
  onToggleDownload,
  savedIds,
  onToggleSave,
  searchQuery,
  setSearchQuery,
  onSummarizeAI,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<'all' | 'audio' | 'video'>('all');
  const [selectedSpeaker, setSelectedSpeaker] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'popular' | 'duration'>('newest');

  // Extract unique speakers
  const speakers = Array.from(new Set(lectures.map((l) => l.speaker)));

  // Filter lectures
  const filteredLectures = lectures.filter((lecture) => {
    // Category match
    if (selectedCategory !== 'all' && lecture.category !== selectedCategory) {
      return false;
    }
    // Type match
    if (selectedType !== 'all' && lecture.type !== selectedType) {
      return false;
    }
    // Speaker match
    if (selectedSpeaker !== 'all' && lecture.speaker !== selectedSpeaker) {
      return false;
    }
    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = lecture.title.toLowerCase().includes(q);
      const matchSpeaker = lecture.speaker.toLowerCase().includes(q);
      const matchDesc = lecture.description.toLowerCase().includes(q);
      const matchTopic = lecture.topics.some((t) => t.toLowerCase().includes(q));
      return matchTitle || matchSpeaker || matchDesc || matchTopic;
    }
    return true;
  });

  // Sort lectures
  const sortedLectures = [...filteredLectures].sort((a, b) => {
    if (sortBy === 'popular') {
      return b.playsCount - a.playsCount;
    }
    if (sortBy === 'duration') {
      return b.durationSec - a.durationSec;
    }
    // Default newest
    return new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime();
  });

  return (
    <div className="space-y-8" dir="rtl">
      {/* Category Grid Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-black" />
            <h2 className="text-2xl font-bold text-black font-serif">
              تصنيفات الإصدارات
            </h2>
          </div>
          {selectedCategory !== 'all' && (
            <button
              onClick={() => setSelectedCategory('all')}
              className="text-xs text-black hover:underline font-bold"
            >
              إظهار كافة التصنيفات
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`p-3.5 rounded-2xl text-right transition-all border ${
              selectedCategory === 'all'
                ? 'bg-black text-white font-bold border-black shadow-xs scale-[1.02]'
                : 'bg-white text-black border-zinc-200 hover:bg-zinc-100'
            }`}
          >
            <div className="text-xs font-bold truncate">جميع التصنيفات</div>
            <div className="text-[10px] opacity-75 mt-0.5">{lectures.length} إصداراً</div>
          </button>

          {categories.map((cat) => {
            const isActive = selectedCategory === cat.name;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.name)}
                className={`p-3.5 rounded-2xl text-right transition-all border ${
                  isActive
                    ? 'bg-black text-white font-bold border-black shadow-xs scale-[1.02]'
                    : 'bg-white text-black border-zinc-200 hover:bg-zinc-100'
                }`}
              >
                <div className="text-xs font-bold truncate">{cat.name}</div>
                <div className="text-[10px] opacity-75 mt-0.5">{cat.count} إصداراً</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter and Control Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-zinc-200 flex flex-wrap items-center justify-between gap-4 shadow-xs">
        <div className="flex flex-wrap items-center gap-3">
          {/* Format Type Filter */}
          <div className="flex items-center bg-zinc-100 p-1 rounded-xl border border-zinc-200 text-xs font-medium">
            <button
              onClick={() => setSelectedType('all')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                selectedType === 'all' ? 'bg-black text-white font-bold' : 'text-zinc-600'
              }`}
            >
              الكل
            </button>
            <button
              onClick={() => setSelectedType('audio')}
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 ${
                selectedType === 'audio' ? 'bg-black text-white font-bold' : 'text-zinc-600'
              }`}
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>صوتي</span>
            </button>
            <button
              onClick={() => setSelectedType('video')}
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 ${
                selectedType === 'video' ? 'bg-black text-white font-bold' : 'text-zinc-600'
              }`}
            >
              <Video className="w-3.5 h-3.5" />
              <span>مرئي</span>
            </button>
          </div>

          {/* Speaker Filter */}
          <select
            value={selectedSpeaker}
            onChange={(e) => setSelectedSpeaker(e.target.value)}
            className="bg-zinc-100 text-black text-xs rounded-xl px-3 py-2 border border-zinc-200 focus:outline-none focus:border-black"
          >
            <option value="all">كافة المشايخ والمحاضرين</option>
            {speakers.map((sp, idx) => (
              <option key={idx} value={sp}>
                {sp}
              </option>
            ))}
          </select>
        </div>

        {/* Sort Filter */}
        <div className="flex items-center gap-2 text-xs text-zinc-600">
          <span className="font-bold text-black">ترتيب حسب:</span>
          <select
            value={sortBy}
            onChange={(e: any) => setSortBy(e.target.value)}
            className="bg-zinc-100 text-black font-bold text-xs rounded-xl px-3 py-2 border border-zinc-200 focus:outline-none"
          >
            <option value="newest">الأحدث نشرأ</option>
            <option value="popular">الأكثر استماعاً</option>
            <option value="duration">الأطول مدة (الدروس الطويلة)</option>
          </select>
        </div>
      </div>

      {/* Lectures Grid Section */}
      {sortedLectures.length === 0 ? (
        <div className="bg-white p-12 rounded-3xl border border-zinc-200 text-center space-y-3">
          <BookOpen className="w-12 h-12 text-zinc-400 mx-auto" />
          <h3 className="text-lg font-bold text-black">
            لم يتم العثور على إصدارات تطابق الفلترة
          </h3>
          <p className="text-xs text-zinc-500 max-w-md mx-auto">
            جرب إزالة كلمات البحث أو تغيير التصنيف المختار للوصول إلى كافة الإصدارات والدروس.
          </p>

          <button
            onClick={() => {
              setSelectedCategory('all');
              setSelectedType('all');
              setSelectedSpeaker('all');
              setSearchQuery('');
            }}
            className="bg-black text-white font-bold text-xs px-4 py-2 rounded-xl mt-2"
          >
            إعادة ضبط الفلاتر
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedLectures.map((lecture) => (
            <LectureCard
              key={lecture.id}
              lecture={lecture}
              onPlay={onPlayLecture}
              onOpenDetail={onOpenDetailModal}
              isDownloaded={downloadedIds.includes(lecture.id)}
              onToggleDownload={onToggleDownload}
              isSaved={savedIds.includes(lecture.id)}
              onToggleSave={onToggleSave}
              onSummarizeAI={onSummarizeAI}
            />
          ))}
        </div>
      )}
    </div>
  );
};
