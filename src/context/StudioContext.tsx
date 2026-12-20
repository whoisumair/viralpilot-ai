import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  AppRoute,
  BillingCycle,
  CalendarPost,
  CreditUsageItem,
  PlanId,
  ProjectItem,
  SocialPlatform,
  UserProfile,
} from '../types';
import {
  ASSETS,
  DEFAULT_BRAND_VOICE,
  INITIAL_CALENDAR_POSTS,
  INITIAL_CREDIT_HISTORY,
  INITIAL_PROJECTS,
  PLAN_META,
} from '../data/assets';

interface PersistedState {
  user: UserProfile;
  planId: PlanId;
  billingCycle: BillingCycle;
  creditsRemaining: number;
  projects: ProjectItem[];
  calendarPosts: CalendarPost[];
  creditHistory: CreditUsageItem[];
}

const STORAGE_KEY = 'viralpilot_ai_studio_v1';

const DEFAULT_STATE: PersistedState = {
  user: {
    name: 'Maya Lin',
    email: 'maya@creatorstudio.io',
    avatar: ASSETS.avatarMaya,
    language: 'English (US)',
    defaultPlatform: 'YouTube Shorts',
    brandVoice: DEFAULT_BRAND_VOICE,
    twoFactorEnabled: true,
    isAuthenticated: true,
  },
  planId: 'pro',
  billingCycle: 'monthly',
  creditsRemaining: 1840,
  projects: INITIAL_PROJECTS,
  calendarPosts: INITIAL_CALENDAR_POSTS,
  creditHistory: INITIAL_CREDIT_HISTORY,
};

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      user: { ...DEFAULT_STATE.user, ...(parsed.user ?? {}) },
      planId: parsed.planId ?? DEFAULT_STATE.planId,
      billingCycle: parsed.billingCycle ?? DEFAULT_STATE.billingCycle,
      creditsRemaining:
        typeof parsed.creditsRemaining === 'number' ? parsed.creditsRemaining : DEFAULT_STATE.creditsRemaining,
      projects: Array.isArray(parsed.projects) ? parsed.projects : DEFAULT_STATE.projects,
      calendarPosts: Array.isArray(parsed.calendarPosts) ? parsed.calendarPosts : DEFAULT_STATE.calendarPosts,
      creditHistory: Array.isArray(parsed.creditHistory) ? parsed.creditHistory : DEFAULT_STATE.creditHistory,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

interface StudioContextValue {
  route: AppRoute;
  navigate: (next: AppRoute, options?: { prefillTopic?: string; activeProjectId?: string }) => void;
  prefillTopic: string;
  setPrefillTopic: (topic: string) => void;
  activeProjectId: string | null;
  setActiveProjectId: (id: string | null) => void;
  activePlatform: SocialPlatform;
  setActivePlatform: (p: SocialPlatform) => void;
  user: UserProfile;
  updateUser: (patch: Partial<UserProfile>) => void;
  planId: PlanId;
  creditsLimit: number;
  creditsRemaining: number;
  billingCycle: BillingCycle;
  setBillingCycle: (cycle: BillingCycle) => void;
  changePlan: (nextPlan: PlanId) => void;
  deductCredits: (amount: number, action: string) => boolean;
  projects: ProjectItem[];
  saveProject: (item: Omit<ProjectItem, 'id' | 'updatedAt'> & { id?: string }) => ProjectItem;
  duplicateProject: (id: string) => void;
  deleteProject: (id: string) => void;
  calendarPosts: CalendarPost[];
  addCalendarPost: (post: Omit<CalendarPost, 'id'>) => void;
  moveCalendarPost: (id: string, targetDayKey: string) => void;
  updateCalendarPostStatus: (id: string, status: CalendarPost['status']) => void;
  deleteCalendarPost: (id: string) => void;
  creditHistory: CreditUsageItem[];
  toast: { message: string; tone: 'success' | 'info' | 'error' } | null;
  showToast: (message: string, tone?: 'success' | 'info' | 'error') => void;
}

const StudioContext = createContext<StudioContextValue | null>(null);

function formatTodayDate(): string {
  return new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function StudioProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(() => loadInitialState());
  const [route, setRoute] = useState<AppRoute>('landing');
  const [prefillTopic, setPrefillTopic] = useState<string>('');
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [activePlatform, setActivePlatform] = useState<SocialPlatform>('All');
  const [toast, setToast] = useState<{ message: string; tone: 'success' | 'info' | 'error' } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const validRoutes: AppRoute[] = [
      'landing',
      'auth',
      'dashboard',
      'script',
      'captions',
      'ideas',
      'thumbnail',
      'calendar',
      'projects',
      'pricing',
      'profile',
      'mobile',
    ];
    const hash = window.location.hash.replace(/^#\/?/, '') as AppRoute;
    if (validRoutes.includes(hash)) {
      setRoute(hash);
    }
    const onHash = () => {
      const next = window.location.hash.replace(/^#\/?/, '') as AppRoute;
      if (validRoutes.includes(next)) {
        setRoute(next);
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const showToast = useCallback((message: string, tone: 'success' | 'info' | 'error' = 'success') => {
    setToast({ message, tone });
    window.setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 2800);
  }, []);

  const navigate = useCallback(
    (next: AppRoute, options?: { prefillTopic?: string; activeProjectId?: string }) => {
      if (options?.prefillTopic !== undefined) {
        setPrefillTopic(options.prefillTopic);
      }
      if (options?.activeProjectId !== undefined) {
        setActiveProjectId(options.activeProjectId);
      }
      setRoute(next);
      window.location.hash = next === 'landing' ? '' : `#/${next}`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const updateUser = useCallback((patch: Partial<UserProfile>) => {
    setState((prev) => ({ ...prev, user: { ...prev.user, ...patch } }));
  }, []);

  const setBillingCycle = useCallback((billingCycle: BillingCycle) => {
    setState((prev) => ({ ...prev, billingCycle }));
  }, []);

  const changePlan = useCallback(
    (nextPlan: PlanId) => {
      const meta = PLAN_META[nextPlan];
      setState((prev) => ({
        ...prev,
        planId: nextPlan,
        creditsRemaining: meta.creditsLimit,
        creditHistory: [
          {
            id: `cred-${Date.now()}`,
            action: `Switched to ${meta.name} Plan`,
            date: formatTodayDate(),
            credits: meta.creditsLimit,
          },
          ...prev.creditHistory,
        ].slice(0, 30),
      }));
      showToast(`Active plan updated to ${meta.name}.`);
    },
    [showToast]
  );

  const deductCredits = useCallback(
    (amount: number, action: string) => {
      if (state.creditsRemaining < amount) {
        showToast('Insufficient credits. Upgrade your plan in Plan & Billing.', 'error');
        return false;
      }
      setState((prev) => ({
        ...prev,
        creditsRemaining: Math.max(0, prev.creditsRemaining - amount),
        creditHistory: [
          {
            id: `cred-${Date.now()}`,
            action,
            date: formatTodayDate(),
            credits: -amount,
          },
          ...prev.creditHistory,
        ].slice(0, 30),
      }));
      return true;
    },
    [state.creditsRemaining, showToast]
  );

  const saveProject = useCallback(
    (item: Omit<ProjectItem, 'id' | 'updatedAt'> & { id?: string }): ProjectItem => {
      const saved: ProjectItem = {
        ...item,
        id: item.id ?? `proj-${Date.now()}`,
        updatedAt: 'Just now',
      };
      setState((prev) => {
        const exists = prev.projects.some((p) => p.id === saved.id);
        const nextProjects = exists
          ? prev.projects.map((p) => (p.id === saved.id ? saved : p))
          : [saved, ...prev.projects];
        return { ...prev, projects: nextProjects };
      });
      showToast('Saved to My Projects.');
      return saved;
    },
    [showToast]
  );

  const duplicateProject = useCallback(
    (id: string) => {
      setState((prev) => {
        const target = prev.projects.find((p) => p.id === id);
        if (!target) return prev;
        const copy: ProjectItem = {
          ...target,
          id: `proj-${Date.now()}`,
          title: `${target.title} (Copy)`,
          updatedAt: 'Just now',
        };
        return { ...prev, projects: [copy, ...prev.projects] };
      });
      showToast('Project duplicated.', 'info');
    },
    [showToast]
  );

  const deleteProject = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        projects: prev.projects.filter((p) => p.id !== id),
      }));
      showToast('Project removed.', 'info');
    },
    [showToast]
  );

  const addCalendarPost = useCallback(
    (post: Omit<CalendarPost, 'id'>) => {
      setState((prev) => ({
        ...prev,
        calendarPosts: [
          ...prev.calendarPosts,
          {
            ...post,
            id: `cal-${Date.now()}`,
          },
        ],
      }));
      showToast('Post scheduled on your Content Calendar.');
    },
    [showToast]
  );

  const moveCalendarPost = useCallback(
    (id: string, targetDayKey: string) => {
      setState((prev) => ({
        ...prev,
        calendarPosts: prev.calendarPosts.map((p) => (p.id === id ? { ...p, dayKey: targetDayKey } : p)),
      }));
      showToast(`Moved post to ${targetDayKey}.`, 'info');
    },
    [showToast]
  );

  const updateCalendarPostStatus = useCallback((id: string, status: CalendarPost['status']) => {
    setState((prev) => ({
      ...prev,
      calendarPosts: prev.calendarPosts.map((p) => (p.id === id ? { ...p, status } : p)),
    }));
  }, []);

  const deleteCalendarPost = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        calendarPosts: prev.calendarPosts.filter((p) => p.id !== id),
      }));
      showToast('Scheduled post deleted.', 'info');
    },
    [showToast]
  );

  const creditsLimit = PLAN_META[state.planId].creditsLimit;

  return (
    <StudioContext.Provider
      value={{
        route,
        navigate,
        prefillTopic,
        setPrefillTopic,
        activeProjectId,
        setActiveProjectId,
        activePlatform,
        setActivePlatform,
        user: state.user,
        updateUser,
        planId: state.planId,
        creditsLimit,
        creditsRemaining: state.creditsRemaining,
        billingCycle: state.billingCycle,
        setBillingCycle,
        changePlan,
        deductCredits,
        projects: state.projects,
        saveProject,
        duplicateProject,
        deleteProject,
        calendarPosts: state.calendarPosts,
        addCalendarPost,
        moveCalendarPost,
        updateCalendarPostStatus,
        deleteCalendarPost,
        creditHistory: state.creditHistory,
        toast,
        showToast,
      }}
    >
      {children}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-20 lg:bottom-6 right-6 z-50 px-4 py-2.5 rounded-lg border text-sm font-medium shadow-xl transition-opacity duration-200 ${
            toast.tone === 'error'
              ? 'bg-error-container text-on-error-container border-error/40'
              : toast.tone === 'info'
                ? 'bg-surface-container-high text-on-surface border-outline-variant'
                : 'bg-surface-container-high text-success border-success/40'
          }`}
        >
          {toast.message}
        </div>
      )}
    </StudioContext.Provider>
  );
}

export function useStudio(): StudioContextValue {
  const ctx = useContext(StudioContext);
  if (!ctx) {
    throw new Error('useStudio must be used inside StudioProvider');
  }
  return ctx;
}
