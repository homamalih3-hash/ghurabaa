import React, { useState, useEffect } from 'react';
import { MainTab, Lecture, NewsAlert, OfflineFile } from './types';
import { CATEGORIES, LECTURES, BREAKING_NEWS, PHOTO_CARDS } from './data/mockData';
import {
  getOfflineFiles,
  saveOfflineFile,
  removeOfflineFile,
  getSavedLectureIds,
  toggleSaveLecture,
  getTotalStorageUsedMb,
} from './utils/offlineStorage';
import { HeaderNavbar } from './components/HeaderNavbar';
import { HeroBanner } from './components/HeroBanner';
import { LibraryView } from './components/LibraryView';
import { LectureCard } from './components/LectureCard';
import { LectureDetailModal } from './components/LectureDetailModal';
import { AudioPlayer } from './components/AudioPlayer';
import { BreakingNewsView } from './components/BreakingNewsView';
import { GalleryView } from './components/GalleryView';
import { HimmahBagView } from './components/HimmahBagView';
import { SpokespersonView } from './components/SpokespersonView';
import { OfflineManagerView } from './components/OfflineManagerView';
import { AndroidStatusBar } from './components/AndroidStatusBar';
import { AndroidBottomNav } from './components/AndroidBottomNav';
import {
  ShieldCheck,
  WifiOff,
  Volume2,
  Bell,
  Download,
  Smartphone,
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<MainTab>('home');
  const [currentLecture, setCurrentLecture] = useState<Lecture | null>(LECTURES[0] || null);
  const [detailLecture, setDetailLecture] = useState<Lecture | null>(null);
  const [selectedNews, setSelectedNews] = useState<NewsAlert | null>(null);

  const [offlineFiles, setOfflineFiles] = useState<OfflineFile[]>([]);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [isSimulatedOffline, setIsSimulatedOffline] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setOfflineFiles(getOfflineFiles());
    setSavedIds(getSavedLectureIds());
  }, []);

  const downloadedIds = offlineFiles.map((f) => f.lectureId);

  const handleToggleDownload = (lecture: Lecture) => {
    if (downloadedIds.includes(lecture.id)) {
      removeOfflineFile(lecture.id);
    } else {
      saveOfflineFile(lecture);
    }
    setOfflineFiles(getOfflineFiles());
  };

  const handleToggleSave = (lectureId: string) => {
    toggleSaveLecture(lectureId);
    setSavedIds(getSavedLectureIds());
  };

  const featuredLecture = LECTURES[0];
  const urgentNewsCount = BREAKING_NEWS.filter((n) => n.isUrgent).length;

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#09090B] flex flex-col font-sans selection:bg-black selection:text-white pb-20">
      {/* Android Native Status Bar */}
      <AndroidStatusBar />

      {/* Top Header Navbar */}
      <HeaderNavbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        breakingNews={BREAKING_NEWS}
        onOpenNewsModal={(news) => setSelectedNews(news)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        isSimulatedOffline={isSimulatedOffline}
        setIsSimulatedOffline={setIsSimulatedOffline}
        downloadedCount={offlineFiles.length}
      />

      {/* Offline Alert Banner if Simulated Offline */}
      {isSimulatedOffline && (
        <div className="bg-black text-white font-bold text-xs py-2 px-4 text-center flex items-center justify-center gap-2 border-b border-zinc-800 animate-pulse">
          <WifiOff className="w-4 h-4" />
          <span>
            أنت الآن تعمل في "وضع الأوفلاين الشامل". يمكنك الاستماع وتصفح كافة المحاضرات والإصدارات المحفوظة بدون إنترنت.
          </span>
        </div>
      )}

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 pb-32">
        {activeTab === 'home' && (
          <div className="space-y-10">
            {/* Hero Banner */}
            <HeroBanner
              featuredLecture={featuredLecture}
              onPlayLecture={(lec) => setCurrentLecture(lec)}
              onOpenDetailModal={(lec) => setDetailLecture(lec)}
              setActiveTab={setActiveTab}
              isSimulatedOffline={isSimulatedOffline}
            />

            {/* Recent & Long Audio Lectures */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-black font-serif flex items-center gap-2">
                    <Volume2 className="w-5 h-5 text-black" />
                    <span>أحدث الإصدارات والدروس المنهجية الممتدة</span>
                  </h2>
                  <p className="text-xs text-zinc-500 mt-0.5 font-medium">
                    دروس مطوّلة تصل لعدة ساعات مع فهارس المحاور والتحميل بدون إنترنت
                  </p>
                </div>

                <button
                  onClick={() => setActiveTab('library')}
                  className="text-xs font-bold text-black hover:underline"
                >
                  عرض كافة الإصدارات ←
                </button>
              </div>

              {LECTURES.length === 0 ? (
                <div className="bg-white p-8 rounded-3xl border border-zinc-200 text-center space-y-2 shadow-xs">
                  <Volume2 className="w-10 h-10 text-zinc-300 mx-auto" />
                  <h3 className="text-base font-bold text-black">لا توجد إصدارات حالياً في القائمة</h3>
                  <p className="text-xs text-zinc-500">تم حذف جميع المقاطع والإصدارات بناءً على طلبك.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {LECTURES.slice(0, 6).map((lec) => (
                    <LectureCard
                      key={lec.id}
                      lecture={lec}
                      onPlay={(l) => setCurrentLecture(l)}
                      onOpenDetail={(l) => setDetailLecture(l)}
                      isDownloaded={downloadedIds.includes(lec.id)}
                      onToggleDownload={handleToggleDownload}
                      isSaved={savedIds.includes(lec.id)}
                      onToggleSave={handleToggleSave}
                      onSummarizeAI={(l) => setDetailLecture(l)}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Quick Navigation Highlight Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <div className="bg-white p-6 rounded-3xl border border-zinc-200 flex items-start gap-4 shadow-xs">
                <div className="w-12 h-12 rounded-2xl bg-black text-white flex items-center justify-center shrink-0">
                  <Bell className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-black font-serif">صحيفة النبأ</h3>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    متابعة الأعداد والتقارير الرسمية، والمقالات والملفات العلمية الصادرة مباشرة عن صحيفة النبأ.
                  </p>
                  <button
                    onClick={() => setActiveTab('breaking_news')}
                    className="text-xs font-bold text-black hover:underline inline-block pt-1"
                  >
                    تصفح أعداد صحيفة النبأ ←
                  </button>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-zinc-200 flex items-start gap-4 shadow-xs">
                <div className="w-12 h-12 rounded-2xl bg-black text-white flex items-center justify-center shrink-0">
                  <Download className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-black font-serif">الاستماع بدون إنترنت (الأوفلاين)</h3>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    حفظ وإدارة المحاضرات الصوتية والدروس على الجهاز للاستماع لها في أي وقت دون الحاجة لشبكة.
                  </p>
                  <button
                    onClick={() => setActiveTab('offline')}
                    className="text-xs font-bold text-black hover:underline inline-block pt-1"
                  >
                    عرض قائمة الدروس المحفوظة ←
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'library' && (
          <LibraryView
            categories={CATEGORIES}
            lectures={LECTURES}
            onPlayLecture={(lec) => setCurrentLecture(lec)}
            onOpenDetailModal={(lec) => setDetailLecture(lec)}
            downloadedIds={downloadedIds}
            onToggleDownload={handleToggleDownload}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onSummarizeAI={(lec) => setDetailLecture(lec)}
          />
        )}

        {activeTab === 'spokesperson' && (
          <SpokespersonView onPlayLecture={(lec) => setCurrentLecture(lec)} />
        )}

        {activeTab === 'breaking_news' && (
          <BreakingNewsView
            newsList={BREAKING_NEWS}
            selectedNewsModal={selectedNews}
            onCloseModal={() => setSelectedNews(null)}
            onOpenModal={(news) => setSelectedNews(news)}
          />
        )}

        {activeTab === 'gallery' && <GalleryView photos={PHOTO_CARDS} />}

        {activeTab === 'himmah' && <HimmahBagView />}

        {activeTab === 'offline' && (
          <OfflineManagerView
            offlineFiles={offlineFiles}
            onRemoveOfflineFile={(id) => {
              removeOfflineFile(id);
              setOfflineFiles(getOfflineFiles());
            }}
            onPlayLecture={(lec) => setCurrentLecture(lec)}
            lecturesList={LECTURES}
            isSimulatedOffline={isSimulatedOffline}
            setIsSimulatedOffline={setIsSimulatedOffline}
            totalStorageMb={getTotalStorageUsedMb()}
          />
        )}
      </main>

      {/* Lecture Detail Modal */}
      <LectureDetailModal
        lecture={detailLecture}
        onClose={() => setDetailLecture(null)}
        onPlay={(lec) => setCurrentLecture(lec)}
        isDownloaded={detailLecture ? downloadedIds.includes(detailLecture.id) : false}
        onToggleDownload={handleToggleDownload}
        isSaved={detailLecture ? savedIds.includes(detailLecture.id) : false}
        onToggleSave={handleToggleSave}
      />

      {/* Persistent Audio Player */}
      <AudioPlayer
        currentLecture={currentLecture}
        onClose={() => setCurrentLecture(null)}
        isDownloaded={currentLecture ? downloadedIds.includes(currentLecture.id) : false}
        onToggleDownload={handleToggleDownload}
        onOpenDetailModal={(lec) => setDetailLecture(lec)}
        onSummarizeAI={(lec) => setDetailLecture(lec)}
      />

      {/* Footer */}
      <footer className="bg-black border-t border-zinc-800 text-zinc-300 text-xs py-8 px-6" dir="rtl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white text-black font-black flex items-center justify-center shadow-xs">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-white font-serif">غُرباء - Ghurabaa App</div>
              <p className="text-[11px] text-zinc-400">
                تطبيق المحاضرات والإصدارات وصحيفة النبأ
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-zinc-400">
            <button onClick={() => setActiveTab('library')} className="hover:text-white">
              الإصدارات
            </button>
            <span>•</span>
            <button onClick={() => setActiveTab('spokesperson')} className="hover:text-white">
              المتحدث الرسمي
            </button>
            <span>•</span>
            <button onClick={() => setActiveTab('breaking_news')} className="hover:text-white">
              صحيفة النبأ
            </button>
            <span>•</span>
            <button onClick={() => setActiveTab('gallery')} className="hover:text-white">
              المؤسسات الإعلامية
            </button>
            <span>•</span>
            <button onClick={() => setActiveTab('himmah')} className="hover:text-white">
              حقيبة المسلم
            </button>
            <span>•</span>
            <button onClick={() => setActiveTab('offline')} className="hover:text-white">
              الاستماع بدون إنترنت
            </button>
          </div>

          <p className="text-[11px] text-zinc-500">
            © {new Date().getFullYear()} تطبيق غُرباء. جميع الحقوق محفوظة.
          </p>
        </div>
      </footer>

      {/* Android Bottom Navigation Bar */}
      <AndroidBottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        downloadedCount={offlineFiles.length}
        urgentNewsCount={urgentNewsCount}
      />
    </div>
  );
}
