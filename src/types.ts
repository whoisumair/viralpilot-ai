export type AppRoute =
  | 'landing'
  | 'auth'
  | 'dashboard'
  | 'script'
  | 'captions'
  | 'ideas'
  | 'thumbnail'
  | 'calendar'
  | 'projects'
  | 'pricing'
  | 'profile'
  | 'mobile';

export type SocialPlatform = 'All' | 'YouTube' | 'TikTok' | 'Instagram' | 'Facebook';
export type GeneratorPlatform = 'YouTube Shorts' | 'TikTok' | 'Instagram Reels' | 'Facebook Video' | 'YouTube' | 'Facebook';

export type ProjectType = 'script' | 'thumbnail' | 'caption' | 'idea';
export type PostStatus = 'Scheduled' | 'Draft' | 'Ready' | 'Published';
export type PlanId = 'free' | 'pro' | 'agency';
export type BillingCycle = 'monthly' | 'yearly';

export interface ScriptScene {
  timeRange: string;
  visualCue: string;
  dialogue: string;
}

export interface ScriptOutput {
  title: string;
  hookType: string;
  hook: string;
  predictedRetention: number;
  scenes: ScriptScene[];
  cta: string;
}

export interface CaptionVariation {
  label: string;
  caption: string;
}

export interface CaptionsOutput {
  variations: CaptionVariation[];
  hashtags: string[];
}

export interface ContentIdea {
  badge: string;
  badgeTone: 'success' | 'primary' | 'secondary' | 'warning';
  platform: string;
  title: string;
  description: string;
  hook: string;
}

export interface ThumbnailConcept {
  headlineText: string;
  subtextBadge: string;
  visualDirection: string;
  estimatedCtr: string;
  paletteAccent: string;
  baseImageKey: 'hero' | 'mic' | 'rig';
}

export interface ProjectItem {
  id: string;
  type: ProjectType;
  title: string;
  platform: string;
  subtitle: string;
  updatedAt: string;
  status: PostStatus;
  viralScore?: number;
  image?: string;
  content?: Record<string, unknown>;
}

export interface CalendarPost {
  id: string;
  dayKey: string; // e.g., 'Sun 20', 'Mon 21', etc.
  time: string;
  title: string;
  platform: 'YouTube' | 'TikTok' | 'Instagram' | 'Facebook';
  status: PostStatus;
}

export interface CreditUsageItem {
  id: string;
  action: string;
  date: string;
  credits: number;
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  language: string;
  defaultPlatform: string;
  brandVoice: string;
  twoFactorEnabled: boolean;
  isAuthenticated: boolean;
}
