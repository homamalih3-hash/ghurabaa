import React, { useState, useRef, useEffect } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  RotateCcw,
  RotateCw,
  Maximize2,
  Minimize2,
  Settings,
  Upload,
  Link as LinkIcon,
  Check,
  Tv,
  Sparkles,
  Shield,
  Layers,
  Sliders,
  Maximize,
} from 'lucide-react';

export interface VideoSourceOption {
  qualityLabel: string;
  url: string;
  isDefault?: boolean;
}

export interface VideoPlayerProps {
  title: string;
  subtitle?: string;
  posterUrl?: string;
  sources?: VideoSourceOption[];
  onClose?: () => void;
  isOpenModal?: boolean;
}

export const AdvancedVideoPlayer: React.FC<VideoPlayerProps> = ({
  title,
  subtitle,
  posterUrl,
  sources,
  onClose,
  isOpenModal = false,
}) => {
  // Default video sources with multiple qualities
  const defaultSources: VideoSourceOption[] = [
    {
      qualityLabel: '1080p Full HD',
      url: 'https://vjs.zencdn.net/v/oceans.mp4',
      isDefault: true,
    },
    {
      qualityLabel: '720p HD',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    },
    {
      qualityLabel: '480p SD',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    },
    {
      qualityLabel: '360p',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    },
  ];

  const activeSources = sources && sources.length > 0 ? sources : defaultSources;

  const [currentQuality, setCurrentQuality] = useState<string>(
    activeSources.find((s) => s.isDefault)?.qualityLabel || activeSources[0].qualityLabel
  );
  const [videoUrl, setVideoUrl] = useState<string>(
    activeSources.find((s) => s.isDefault)?.url || activeSources[0].url
  );

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const playerContainerRef = useRef<HTMLDivElement | null>(null);

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [volume, setVolume] = useState<number>(1);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [showSettings, setShowSettings] = useState<boolean>(false);
  const [showQualityMenu, setShowQualityMenu] = useState<boolean>(false);
  const [showSpeedMenu, setShowSpeedMenu] = useState<boolean>(false);
  const [aspectRatio, setAspectRatio] = useState<'16:9' | 'fit' | 'cover'>('16:9');
  const [customUrlInput, setCustomUrlInput] = useState<string>('');
  const [showCustomUrlModal, setShowCustomUrlModal] = useState<boolean>(false);
  const [hasError, setHasError] = useState<boolean>(false);

  // Automatically load video source on URL change
  useEffect(() => {
    setHasError(false);
    if (videoRef.current) {
      videoRef.current.load();
      if (isPlaying) {
        videoRef.current.play().catch(() => setIsPlaying(false));
      }
    }
  }, [videoUrl]);

  // Sync quality switch while preserving play time
  const handleQualityChange = (option: VideoSourceOption) => {
    if (!videoRef.current) return;
    const prevTime = videoRef.current.currentTime;
    const wasPlaying = !videoRef.current.paused;

    setCurrentQuality(option.qualityLabel);
    setVideoUrl(option.url);

    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.currentTime = prevTime;
        if (wasPlaying) {
          videoRef.current.play().catch(() => {});
        }
      }
    }, 150);

    setShowQualityMenu(false);
    setShowSettings(false);
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      setDuration(videoRef.current.duration || 0);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
    }
  };

  const skipTime = (seconds: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.min(
        Math.max(videoRef.current.currentTime + seconds, 0),
        duration
      );
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (videoRef.current) {
      videoRef.current.volume = val;
      setIsMuted(val === 0);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    if (isMuted) {
      videoRef.current.muted = false;
      setIsMuted(false);
      videoRef.current.volume = volume || 0.8;
    } else {
      videoRef.current.muted = true;
      setIsMuted(true);
    }
  };

  const handleSpeedChange = (speed: number) => {
    setPlaybackRate(speed);
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
    setShowSpeedMenu(false);
    setShowSettings(false);
  };

  const toggleFullscreen = () => {
    if (!playerContainerRef.current) return;

    if (!document.fullscreenElement) {
      playerContainerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const togglePictureInPicture = async () => {
    if (!videoRef.current) return;
    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
      } else {
        await videoRef.current.requestPictureInPicture();
      }
    } catch (err) {
      console.log('PiP not supported or cancelled');
    }
  };

  // Upload custom video file from device
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const blobUrl = URL.createObjectURL(file);
      setVideoUrl(blobUrl);
      setCurrentQuality(`ملف محلي (${file.name})`);
      setIsPlaying(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.play().catch(() => {});
        }
      }, 200);
    }
  };

  const handleApplyCustomUrl = () => {
    if (customUrlInput.trim()) {
      setVideoUrl(customUrlInput.trim());
      setCurrentQuality('رابط مخصص');
      setShowCustomUrlModal(false);
      setCustomUrlInput('');
      setIsPlaying(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.play().catch(() => {});
        }
      }, 200);
    }
  };

  const formatTime = (timeInSec: number) => {
    if (isNaN(timeInSec)) return '00:00';
    const minutes = Math.floor(timeInSec / 60);
    const seconds = Math.floor(timeInSec % 60);
    return `${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const speeds = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];

  const content = (
    <div
      ref={playerContainerRef}
      className="bg-black text-white rounded-3xl overflow-hidden shadow-2xl border border-zinc-800 flex flex-col relative group"
      dir="rtl"
    >
      {/* Video Title Header */}
      <div className="p-4 bg-gradient-to-b from-black/90 to-transparent flex items-center justify-between z-20">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white text-black rounded-xl font-bold">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm md:text-base font-bold font-serif text-white">{title}</h3>
            {subtitle && <p className="text-xs text-zinc-400">{subtitle}</p>}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 font-mono">
            <Sparkles className="w-3 h-3 animate-spin" />
            <span>جودة عالية ({currentQuality})</span>
          </span>

          <label className="cursor-pointer bg-zinc-800 hover:bg-zinc-700 text-white text-xs px-3 py-1.5 rounded-xl border border-zinc-700 flex items-center gap-1.5 font-bold transition-all">
            <Upload className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">تشغيل فيديو خاص</span>
            <input
              type="file"
              accept="video/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>

          <button
            onClick={() => setShowCustomUrlModal(true)}
            className="p-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700 transition-all"
            title="رابط فيديو آخر"
          >
            <LinkIcon className="w-4 h-4" />
          </button>

          {onClose && (
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-bold ml-2"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Main Video Viewport */}
      <div className="relative w-full aspect-video bg-black flex items-center justify-center overflow-hidden">
        <video
          key={videoUrl}
          ref={videoRef}
          src={videoUrl}
          poster={posterUrl}
          playsInline
          crossOrigin="anonymous"
          className={`w-full h-full ${
            aspectRatio === 'cover'
              ? 'object-cover'
              : aspectRatio === 'fit'
              ? 'object-contain'
              : 'object-fill'
          }`}
          onTimeUpdate={handleTimeUpdate}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onLoadedMetadata={handleTimeUpdate}
          onCanPlay={() => setHasError(false)}
          onError={() => {
            console.warn('Video failed to load:', videoUrl);
            setHasError(true);
          }}
          onClick={togglePlay}
        />

        {/* Center Big Play Button overlay */}
        {!isPlaying && !hasError && (
          <button
            onClick={togglePlay}
            className="absolute p-5 rounded-full bg-white/90 text-black hover:bg-white hover:scale-110 transition-all shadow-2xl backdrop-blur-md z-10"
          >
            <Play className="w-8 h-8 fill-black translate-x-0.5" />
          </button>
        )}

        {/* Error Fallback Banner */}
        {hasError && (
          <div className="absolute inset-0 bg-black/90 z-20 flex flex-col items-center justify-center p-6 text-center space-y-3">
            <div className="p-3 bg-red-500/20 text-red-400 border border-red-500/40 rounded-full">
              <Tv className="w-8 h-8" />
            </div>
            <h4 className="font-bold text-sm text-white font-serif">تعذر تشغيل الرابط الحالي تلقائياً</h4>
            <p className="text-xs text-zinc-400 max-w-sm leading-relaxed">
              قد يكون الرابط الخارجي مقيداً بسياسات الحماية في المتصفح. يمكنك التبديل فوراً إلى سيرفر بث آخر أو رفع فيديو محلي من جهازك.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <button
                onClick={() => {
                  setHasError(false);
                  setVideoUrl('https://vjs.zencdn.net/v/oceans.mp4');
                  setCurrentQuality('1080p (سيرفر مباشر)');
                }}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-all shadow-sm"
              >
                تشغيل السيرفر المباشر الفائق
              </button>
              <label className="cursor-pointer bg-zinc-800 hover:bg-zinc-700 text-white text-xs px-4 py-2 rounded-xl border border-zinc-700 font-bold transition-all">
                رفع فيديو من جهازك
                <input
                  type="file"
                  accept="video/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        )}

        {/* Custom URL Modal Overlay */}
        {showCustomUrlModal && (
          <div className="absolute inset-0 bg-black/85 backdrop-blur-sm z-30 flex items-center justify-center p-6">
            <div className="bg-zinc-900 border border-zinc-700 p-6 rounded-2xl max-w-md w-full space-y-4">
              <h4 className="font-bold text-sm flex items-center gap-2">
                <LinkIcon className="w-4 h-4 text-emerald-400" />
                <span>تشغيل فيديو مباشر من رابط خارجي</span>
              </h4>
              <p className="text-xs text-zinc-400">
                أدخل رابط فيديو مباشر (MP4 / WebM / M3U8) لتشغيله عبر المشغل المتقدم:
              </p>
              <input
                type="text"
                value={customUrlInput}
                onChange={(e) => setCustomUrlInput(e.target.value)}
                placeholder="https://example.com/video.mp4"
                className="w-full bg-black border border-zinc-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
              />
              <div className="flex justify-end gap-2 pt-2">
                <button
                  onClick={() => setShowCustomUrlModal(false)}
                  className="px-3 py-1.5 rounded-xl bg-zinc-800 text-xs font-bold text-zinc-300 hover:bg-zinc-700"
                >
                  إلغاء
                </button>
                <button
                  onClick={handleApplyCustomUrl}
                  className="px-4 py-1.5 rounded-xl bg-white text-black text-xs font-bold hover:bg-zinc-200"
                >
                  تشغيل الرابط
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Video Control Bar */}
      <div className="p-4 bg-gradient-to-t from-black via-black/90 to-transparent space-y-3 z-20">
        {/* Progress Bar & Seek */}
        <div className="space-y-1">
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={currentTime}
            onChange={handleSeek}
            className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-white hover:h-2.5 transition-all"
          />

          <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 font-bold">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Buttons Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Left Controls (Play, Seek, Volume) */}
          <div className="flex items-center gap-3">
            <button
              onClick={togglePlay}
              className="p-2.5 rounded-full bg-white text-black hover:bg-zinc-200 transition-all font-bold shadow-sm"
              title={isPlaying ? 'إيقاف مؤقت' : 'تشغيل'}
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 fill-black" />
              ) : (
                <Play className="w-5 h-5 fill-black translate-x-0.5" />
              )}
            </button>

            <button
              onClick={() => skipTime(-10)}
              className="p-2 rounded-full bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700"
              title="تراجع 10 ثوانٍ"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              onClick={() => skipTime(10)}
              className="p-2 rounded-full bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700"
              title="تقديم 10 ثوانٍ"
            >
              <RotateCw className="w-4 h-4" />
            </button>

            {/* Volume */}
            <div className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-2xl">
              <button onClick={toggleMute} className="text-zinc-300 hover:text-white">
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-4 h-4 text-red-400" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-16 h-1 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-white"
              />
            </div>
          </div>

          {/* Right Controls (Quality, Speed, Aspect, Fullscreen) */}
          <div className="flex items-center gap-2 relative">
            {/* Quality Selector Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowQualityMenu(!showQualityMenu);
                  setShowSpeedMenu(false);
                }}
                className="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl text-xs font-bold border border-zinc-700 flex items-center gap-1.5"
              >
                <Tv className="w-3.5 h-3.5 text-emerald-400" />
                <span>{currentQuality}</span>
              </button>

              {showQualityMenu && (
                <div className="absolute bottom-10 left-0 bg-zinc-900 border border-zinc-700 rounded-2xl p-2 shadow-2xl space-y-1 min-w-[140px] z-50">
                  <div className="text-[10px] text-zinc-500 font-bold px-2 py-1 border-b border-zinc-800">
                    اختر جودة العرض:
                  </div>
                  {activeSources.map((opt) => (
                    <button
                      key={opt.qualityLabel}
                      onClick={() => handleQualityChange(opt)}
                      className={`w-full text-right px-3 py-1.5 rounded-xl text-xs font-bold flex items-center justify-between ${
                        currentQuality === opt.qualityLabel
                          ? 'bg-white text-black'
                          : 'text-zinc-300 hover:bg-zinc-800'
                      }`}
                    >
                      <span>{opt.qualityLabel}</span>
                      {currentQuality === opt.qualityLabel && <Check className="w-3.5 h-3.5" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Speed Selector */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowSpeedMenu(!showSpeedMenu);
                  setShowQualityMenu(false);
                }}
                className="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl text-xs font-bold border border-zinc-700 font-mono"
              >
                <span>{playbackRate}x</span>
              </button>

              {showSpeedMenu && (
                <div className="absolute bottom-10 left-0 bg-zinc-900 border border-zinc-700 rounded-2xl p-2 shadow-2xl space-y-1 min-w-[110px] z-50">
                  <div className="text-[10px] text-zinc-500 font-bold px-2 py-1 border-b border-zinc-800">
                    سرعة التشغيل:
                  </div>
                  {speeds.map((s) => (
                    <button
                      key={s}
                      onClick={() => handleSpeedChange(s)}
                      className={`w-full text-right px-3 py-1 rounded-xl text-xs font-bold font-mono flex items-center justify-between ${
                        playbackRate === s
                          ? 'bg-white text-black'
                          : 'text-zinc-300 hover:bg-zinc-800'
                      }`}
                    >
                      <span>{s === 1 ? '1x (عادي)' : `${s}x`}</span>
                      {playbackRate === s && <Check className="w-3.5 h-3.5" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Aspect Ratio Switch */}
            <button
              onClick={() => {
                const nextRatio = aspectRatio === '16:9' ? 'fit' : aspectRatio === 'fit' ? 'cover' : '16:9';
                setAspectRatio(nextRatio);
              }}
              className="px-2.5 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl text-xs font-bold border border-zinc-700"
              title="تنسيق الشاشة"
            >
              {aspectRatio}
            </button>

            {/* Picture in Picture */}
            <button
              onClick={togglePictureInPicture}
              className="p-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl border border-zinc-700"
              title="صورة داخل صورة"
            >
              <Layers className="w-4 h-4" />
            </button>

            {/* Fullscreen Toggle */}
            <button
              onClick={toggleFullscreen}
              className="p-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl border border-zinc-700"
              title="شاشة كاملة"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  if (isOpenModal) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
        <div className="w-full max-w-4xl">{content}</div>
      </div>
    );
  }

  return content;
};
