import { Lecture, OfflineFile } from '../types';

const STORAGE_KEY = 'ghurabaa_offline_files_v1';
const SAVED_LECTURES_KEY = 'ghurabaa_saved_lectures_v1';

export function getOfflineFiles(): OfflineFile[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveOfflineFile(lecture: Lecture): OfflineFile {
  const current = getOfflineFiles();
  const existing = current.find((item) => item.lectureId === lecture.id);
  if (existing) return existing;

  const newItem: OfflineFile = {
    id: `off-${Date.now()}`,
    lectureId: lecture.id,
    title: lecture.title,
    speaker: lecture.speaker,
    fileSize: lecture.fileSize,
    sizeMb: parseFloat(lecture.fileSize) || 85,
    downloadedAt: new Date().toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }),
    audioBlobUrl: lecture.audioUrl,
  };

  const updated = [newItem, ...current];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return newItem;
}

export function removeOfflineFile(lectureId: string): void {
  const current = getOfflineFiles();
  const updated = current.filter((item) => item.lectureId !== lectureId);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

export function isLectureDownloaded(lectureId: string): boolean {
  const current = getOfflineFiles();
  return current.some((item) => item.lectureId === lectureId);
}

export function getSavedLectureIds(): string[] {
  try {
    const raw = localStorage.getItem(SAVED_LECTURES_KEY);
    if (!raw) return ['lec-1'];
    return JSON.parse(raw);
  } catch {
    return ['lec-1'];
  }
}

export function toggleSaveLecture(lectureId: string): boolean {
  const current = getSavedLectureIds();
  let updated: string[];
  let isSavedNow = false;

  if (current.includes(lectureId)) {
    updated = current.filter((id) => id !== lectureId);
    isSavedNow = false;
  } else {
    updated = [...current, lectureId];
    isSavedNow = true;
  }

  localStorage.setItem(SAVED_LECTURES_KEY, JSON.stringify(updated));
  return isSavedNow;
}

export function getTotalStorageUsedMb(): number {
  const files = getOfflineFiles();
  return files.reduce((acc, curr) => acc + (curr.sizeMb || 80), 0);
}
