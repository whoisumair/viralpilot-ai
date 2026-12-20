import { CalendarPost, CreditUsageItem, PlanId, ProjectItem } from '../types';

export const ASSETS = {
  thumbnailHero: '/src/assets/images/thumbnail_hero_ai_1797779525179.jpg',
  thumbnailAlt1: '/src/assets/images/thumbnail_alt_1_1797779525812.jpg',
  thumbnailAlt2: '/src/assets/images/thumbnail_alt_2_1797779524500.jpg',
  avatarMaya: '/src/assets/images/avatar_creator_1_1797779524019.jpg',
  avatarDevon: '/src/assets/images/avatar_creator_2_1797779525601.jpg',
  avatarElena: '/src/assets/images/avatar_creator_3_1797779525371.jpg',
};

export const THUMBNAIL_BACKDROPS: Record<'hero' | 'mic' | 'rig', { src: string; label: string }> = {
  hero: { src: ASSETS.thumbnailHero, label: 'Holographic Desk' },
  mic: { src: ASSETS.thumbnailAlt1, label: 'Cinema Mic Setup' },
  rig: { src: ASSETS.thumbnailAlt2, label: 'Vertical Creator Rig' },
};

export const PLAN_META: Record<
  PlanId,
  { name: string; monthlyPrice: number; yearlyPrice: number; creditsLimit: number; summary: string }
> = {
  free: {
    name: 'Free',
    monthlyPrice: 0,
    yearlyPrice: 0,
    creditsLimit: 100,
    summary: 'Essential AI script and caption tools for getting started.',
  },
  pro: {
    name: 'Creator Pro',
    monthlyPrice: 29,
    yearlyPrice: 23,
    creditsLimit: 2500,
    summary: 'Complete studio access for full-time solo creators.',
  },
  agency: {
    name: 'Agency',
    monthlyPrice: 79,
    yearlyPrice: 63,
    creditsLimit: 10000,
    summary: 'Built for agencies and multi-channel creator teams.',
  },
};

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-script-1',
    type: 'script',
    title: '5 AI Tools That Cut Editing Time by 80%',
    platform: 'YouTube Shorts',
    subtitle: '45s · "Most creators spend 4 hours editing..."',
    updatedAt: '2h ago',
    status: 'Scheduled',
    viralScore: 94,
    content: {
      title: '5 AI Tools That Cut Editing Time by 80%',
      hookType: 'Curiosity Gap',
      hook: 'Most creators spend 4 hours editing a 45-second Short—here is the 3-step AI pipeline that cut my production time by 80%.',
      predictedRetention: 94,
      scenes: [
        {
          timeRange: '0:04 – 0:15',
          visualCue: 'Fast screen recording of ViralPilot hook scorer',
          dialogue:
            'First, stop writing from a blank page. Drop your topic into ViralPilot AI and pick the highest-scoring curiosity hook before you even turn on your camera.',
        },
        {
          timeRange: '0:16 – 0:28',
          visualCue: 'Tight A-roll punch-in + kinetic captions',
          dialogue:
            'Second, batch your B-roll cues right from the generated scene list. Every 4 seconds gets a visual pattern interrupt so viewers never swipe away.',
        },
        {
          timeRange: '0:29 – 0:38',
          visualCue: 'Split screen thumbnail + calendar drag',
          dialogue:
            'Finally, generate your cover and captions in one click, then drop the whole package onto your weekly calendar.',
        },
      ],
      cta: "Comment 'PILOT' and I'll send you my exact 5-tool checklist so you can ship twice as fast this week.",
    },
  },
  {
    id: 'proj-thumb-1',
    type: 'thumbnail',
    title: 'Holographic Creator Desk Cover (16:9)',
    platform: 'YouTube',
    subtitle: '1920 × 1080 · Est. CTR 11.4%',
    updatedAt: '5h ago',
    status: 'Published',
    viralScore: 91,
    image: ASSETS.thumbnailHero,
    content: {
      prompt:
        'Futuristic creator studio desk with glowing holographic AI timeline floating in mid-air, dramatic violet and cool blue rim lighting, ultra sharp editorial look.',
      headlineText: '80% FASTER EDITS',
      subtextBadge: 'AI PIPELINE',
      baseImageKey: 'hero',
      aspectRatio: '16:9',
      stylePreset: 'Tech Editorial',
      estimatedCtr: '11.4%',
    },
  },
  {
    id: 'proj-cap-1',
    type: 'caption',
    title: 'Morning Desk Reset Carousel',
    platform: 'Instagram Reels',
    subtitle: '3 variations + 7 smart hashtags',
    updatedAt: 'Yesterday',
    status: 'Draft',
    viralScore: 88,
    content: {
      topic: 'Behind the scenes of my 2026 minimalist creator desk setup and 3 AI tools I use daily.',
      variations: [
        {
          label: 'High Save Rate',
          caption:
            'Built a clutter-free 2026 studio that cuts my filming setup to 90 seconds. Drop "GEAR" below if you want the full breakdown link.',
        },
        {
          label: 'Story Hook',
          caption:
            'Used to spend half my morning fixing cables and lighting before hitting record. Swapped to this 3-tool AI + desk workflow and never looked back. Which part of your setup slows you down?',
        },
        {
          label: 'Short & Minimal',
          caption: 'Clean desk, faster edits, zero friction. 2026 creator studio tour in 30s.',
        },
      ],
      hashtags: [
        '#CreatorSetup',
        '#DeskTour2026',
        '#AIToolsForCreators',
        '#VideoEditingWorkflow',
        '#MinimalistStudio',
        '#ReelsTips',
        '#ContentCreation',
      ],
    },
  },
  {
    id: 'proj-idea-1',
    type: 'idea',
    title: '2-Second Visual Trick for Watch Time',
    platform: 'TikTok',
    subtitle: 'Saved to Q4 Viral Hooks collection',
    updatedAt: 'Dec 18',
    status: 'Ready',
    viralScore: 95,
    content: {
      description: 'Teardown of 3 viral intros showing exact frame cuts, audio risers, and subtitle placement.',
      hook: '80% of viewers leave before second 3—fix it with this one framing shift.',
    },
  },
];

export const INITIAL_CALENDAR_POSTS: CalendarPost[] = [
  {
    id: 'cal-1',
    dayKey: 'Sun 20',
    time: '5:00 PM',
    title: '3-Second Hook Breakdown',
    platform: 'TikTok',
    status: 'Scheduled',
  },
  {
    id: 'cal-2',
    dayKey: 'Mon 21',
    time: '9:00 AM',
    title: '5 AI Tools for Creators',
    platform: 'YouTube',
    status: 'Scheduled',
  },
  {
    id: 'cal-3',
    dayKey: 'Tue 22',
    time: '12:30 PM',
    title: 'Minimalist Lighting Guide',
    platform: 'Instagram',
    status: 'Draft',
  },
  {
    id: 'cal-4',
    dayKey: 'Thu 24',
    time: '6:00 PM',
    title: '2026 Desk Tour',
    platform: 'Facebook',
    status: 'Ready',
  },
];

export const INITIAL_CREDIT_HISTORY: CreditUsageItem[] = [
  {
    id: 'cred-1',
    action: 'AI Thumbnail Studio · 16:9 Render',
    date: 'Dec 20, 2026',
    credits: -15,
  },
  {
    id: 'cred-2',
    action: 'AI Viral Script · YouTube Shorts',
    date: 'Dec 20, 2026',
    credits: -5,
  },
  {
    id: 'cred-3',
    action: 'Caption & Hashtag Batch',
    date: 'Dec 19, 2026',
    credits: -3,
  },
];

export const WEEK_DAYS = [
  { key: 'Sun 20', dayNum: 20, label: 'Sun 20', isToday: true },
  { key: 'Mon 21', dayNum: 21, label: 'Mon 21', isToday: false },
  { key: 'Tue 22', dayNum: 22, label: 'Tue 22', isToday: false },
  { key: 'Wed 23', dayNum: 23, label: 'Wed 23', isToday: false },
  { key: 'Thu 24', dayNum: 24, label: 'Thu 24', isToday: false },
  { key: 'Fri 25', dayNum: 25, label: 'Fri 25', isToday: false },
  { key: 'Sat 26', dayNum: 26, label: 'Sat 26', isToday: false },
];

export const DEFAULT_BRAND_VOICE =
  'Direct, practical, zero-fluff creator tone. Open with a clear time-saving promise, avoid buzzwords, and end with a single concrete CTA.';
