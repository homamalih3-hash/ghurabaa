export type ContentType = 'audio' | 'video' | 'article';

export interface LectureChapter {
  title: string;
  timeSec: number;
}

export interface Lecture {
  id: string;
  title: string;
  speaker: string;
  speakerTitle?: string;
  category: string;
  topics: string[];
  type: ContentType;
  duration: string; // e.g. "02:45:10"
  durationSec: number;
  fileSize: string; // e.g. "145 ميجابايت"
  audioUrl: string;
  videoEmbedUrl?: string;
  posterUrl: string;
  description: string;
  publishDate: string;
  playsCount: number;
  isBreaking?: boolean;
  isSaved?: boolean;
  isOffline?: boolean;
  transcript?: string;
  chapters?: LectureChapter[];
}

export interface Category {
  id: string;
  name: string;
  iconName: string;
  count: number;
  description: string;
  color: string;
}

export interface NewsAlert {
  id: string;
  title: string;
  summary: string;
  fullContent: string;
  timestamp: string;
  isUrgent: boolean;
  category: string;
  source: string;
}

export interface PhotoCard {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  downloadsCount: number;
  tags: string[];
  description: string;
}

export interface OfflineFile {
  id: string;
  lectureId: string;
  title: string;
  speaker: string;
  fileSize: string;
  sizeMb: number;
  downloadedAt: string;
  audioBlobUrl?: string;
}

export interface SecurityStatus {
  shieldStatus: string;
  encryptionProtocol: string;
  firewallEngine: string;
  tamperCheck: string;
  patchVersion: string;
  lastUpdate: string;
  threatIndex: string;
  supportStatus: string;
  logs: {
    id: string;
    title: string;
    status: string;
    time: string;
  }[];
}

export interface SupportMessage {
  id: string;
  sender: 'user' | 'ai' | 'support';
  text: string;
  time: string;
}

export type MainTab =
  | 'home'
  | 'library'
  | 'spokesperson'
  | 'lectures'
  | 'breaking_news'
  | 'gallery'
  | 'himmah'
  | 'offline'
  | 'security'
  | 'support';
