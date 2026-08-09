import React from 'react';
import {
  Download,
  WifiOff,
  Trash2,
  Play,
  HardDrive,
  ShieldCheck,
  FolderDown,
  Volume2,
} from 'lucide-react';
import { Lecture, OfflineFile } from '../types';

interface OfflineManagerViewProps {
  offlineFiles: OfflineFile[];
  onRemoveOfflineFile: (lectureId: string) => void;
  onPlayLecture: (lecture: Lecture) => void;
  lecturesList: Lecture[];
  isSimulatedOffline: boolean;
  setIsSimulatedOffline: (val: boolean) => void;
  totalStorageMb: number;
}

export const OfflineManagerView: React.FC<OfflineManagerViewProps> = ({
  offlineFiles,
  onRemoveOfflineFile,
  onPlayLecture,
  lecturesList,
  isSimulatedOffline,
  setIsSimulatedOffline,
  totalStorageMb,
}) => {
  // Find full lecture objects for downloaded files
  const downloadedLectures = lecturesList.filter((l) =>
    offlineFiles.some((off) => off.lectureId === l.id)
  );

  return (
    <div className="space-y-8" dir="rtl">
      {/* Title & Status Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-200 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <Download className="w-7 h-7 text-black" />
            <h2 className="text-2xl font-bold text-black font-serif">
              مكتبة الدروس المحفوظة (الاستماع بدون إنترنت)
            </h2>
          </div>
          <p className="text-xs text-zinc-500 mt-1 font-medium">
            إدارة كافة المحاضرات والصوتيات المحفوظة في التخزين المحلي الآمن للاستماع في أي وقت وأي مكان.
          </p>
        </div>

        {/* Offline Mode Switcher */}
        <div className="flex items-center gap-3 bg-white p-3 rounded-2xl border border-zinc-200 shadow-xs">
          <div className="flex items-center gap-2 text-xs">
            <WifiOff
              className={`w-5 h-5 ${
                isSimulatedOffline ? 'text-black animate-bounce' : 'text-zinc-500'
              }`}
            />
            <div>
              <div className="font-bold text-black">
                {isSimulatedOffline ? 'وضع عدم الاتصال مفعّل' : 'تجربة وضع الأوفلاين الشامل'}
              </div>
              <div className="text-[10px] text-zinc-500">
                اختبار عمل التطبيق عند انقطاع الانترنت
              </div>
            </div>
          </div>
          <button
            onClick={() => setIsSimulatedOffline(!isSimulatedOffline)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
              isSimulatedOffline
                ? 'bg-black text-white shadow-xs'
                : 'bg-zinc-100 text-black border border-zinc-300 hover:bg-zinc-200'
            }`}
          >
            {isSimulatedOffline ? 'إيقاف الاختبار' : 'تفعيل وضع الأوفلاين'}
          </button>
        </div>
      </div>

      {/* Storage Gauge Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-3xl border border-zinc-200 space-y-3 shadow-xs">
          <div className="flex items-center justify-between text-xs text-black">
            <span className="flex items-center gap-1.5 font-bold text-black">
              <HardDrive className="w-4 h-4" />
              <span>إجمالي المساحة المستخدمة</span>
            </span>
            <span className="font-mono text-black font-bold">
              {totalStorageMb.toFixed(1)} ميجابايت
            </span>
          </div>

          <div className="w-full h-3 bg-zinc-100 rounded-full overflow-hidden border border-zinc-200">
            <div
              className="h-full bg-black rounded-full transition-all duration-500"
              style={{ width: `${Math.min((totalStorageMb / 1024) * 100, 100)}%` }}
            />
          </div>

          <p className="text-[11px] text-zinc-500">
            المساحة المتاحة متوافقة مع قواعد التخزين المحلي الآمن والمشفر (IndexedDB).
          </p>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-zinc-200 space-y-2 shadow-xs">
          <div className="flex items-center gap-2 text-black font-bold text-xs">
            <FolderDown className="w-4 h-4" />
            <span>عدد الدروس المحفوظة أوفلاين</span>
          </div>
          <div className="text-3xl font-bold text-black font-mono">{offlineFiles.length}</div>
          <p className="text-[11px] text-zinc-500">محاضرة جاهزة للتشغيل الفوري</p>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-zinc-200 space-y-2 shadow-xs">
          <div className="flex items-center gap-2 text-black font-bold text-xs">
            <ShieldCheck className="w-4 h-4 text-black" />
            <span>حالة السلامة والتشفير</span>
          </div>
          <div className="text-sm font-bold text-black">مشفر ومؤمن بنسبة 100%</div>
          <p className="text-[11px] text-zinc-500">
            حماية بيانات محلية وتشفير كامل للملفات المخزنة.
          </p>
        </div>
      </div>

      {/* Downloaded Files List */}
      {downloadedLectures.length === 0 ? (
        <div className="bg-white p-12 rounded-3xl border border-zinc-200 text-center space-y-3 shadow-xs">
          <Download className="w-12 h-12 text-zinc-400 mx-auto" />
          <h3 className="text-lg font-bold text-black">لا توجد محاضرات محفوظة حالياً</h3>
          <p className="text-xs text-zinc-500 max-w-md mx-auto">
            يمكنك حفظ أي محاضرة للاستماع إليها بدون إنترنت بالضغط على زر "تحميل أوفلاين" في بطاقات الدروس.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-black font-serif flex items-center gap-2">
            <Volume2 className="w-5 h-5 text-black" />
            <span>قائمة الدروس المحفوظة جاهزة للتشغيل بدون إنترنت</span>
          </h3>

          <div className="space-y-3">
            {downloadedLectures.map((lecture) => {
              const fileInfo = offlineFiles.find((f) => f.lectureId === lecture.id);
              return (
                <div
                  key={lecture.id}
                  className="bg-white hover:bg-zinc-50 border border-zinc-200 p-4 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all shadow-xs"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={lecture.posterUrl}
                      alt={lecture.title}
                      className="w-16 h-16 rounded-xl object-cover border border-zinc-200 shrink-0"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] bg-zinc-100 text-black font-bold px-2 py-0.5 rounded-full border border-zinc-300">
                          {lecture.category}
                        </span>
                        <span className="text-[10px] text-zinc-500 font-mono">
                          {lecture.duration}
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-black mt-1 font-serif">{lecture.title}</h4>
                      <p className="text-xs text-zinc-600 font-medium">{lecture.speaker}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-3 pt-2 md:pt-0 border-t md:border-t-0 border-zinc-100">
                    <span className="text-xs text-zinc-500 font-mono">
                      {fileInfo?.fileSize || lecture.fileSize}
                    </span>

                    <button
                      onClick={() => onPlayLecture(lecture)}
                      className="bg-black hover:bg-zinc-800 text-white font-bold text-xs px-4 py-2 rounded-full flex items-center gap-1.5 shadow-xs"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>تشغيل أوفلاين</span>
                    </button>

                    <button
                      onClick={() => onRemoveOfflineFile(lecture.id)}
                      className="p-2 text-zinc-400 hover:text-black hover:bg-zinc-100 rounded-full transition-colors"
                      title="حذف من المحفوظات"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
