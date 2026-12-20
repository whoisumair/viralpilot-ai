import React, { useState } from 'react';
import {
  CalendarDays,
  CreditCard,
  Film,
  FolderOpen,
  Hash,
  Home,
  Image as ImageIcon,
  LayoutDashboard,
  Lightbulb,
  Menu,
  Settings,
  Smartphone,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { AppRoute } from '../types';
import { useStudio } from '../context/StudioContext';
import { PLAN_META } from '../data/assets';
import { BrandLogo } from './BrandLogo';
import { SafeImage } from './SafeImage';

interface StudioShellProps {
  header: React.ReactNode;
  children: React.ReactNode;
}

const PRIMARY_NAV: Array<{ id: AppRoute; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'script', label: 'Script Generator', icon: Film },
  { id: 'captions', label: 'Captions & Tags', icon: Hash },
  { id: 'ideas', label: 'Content Ideas', icon: Lightbulb },
  { id: 'thumbnail', label: 'Thumbnail Studio', icon: ImageIcon },
  { id: 'calendar', label: 'Content Calendar', icon: CalendarDays },
  { id: 'projects', label: 'My Projects', icon: FolderOpen },
];

const SECONDARY_NAV: Array<{ id: AppRoute; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'mobile', label: 'Mobile Studio', icon: Smartphone },
  { id: 'pricing', label: 'Plan & Billing', icon: CreditCard },
  { id: 'profile', label: 'Profile & Settings', icon: Settings },
];

export function StudioShell({ header, children }: StudioShellProps) {
  const { route, navigate, user, planId, creditsRemaining, creditsLimit } = useStudio();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const pct = creditsLimit > 0 ? Math.min(100, Math.round((creditsRemaining / creditsLimit) * 100)) : 0;

  const renderSidebarContent = () => (
    <div className="flex flex-col justify-between h-full gap-6">
      <div className="flex flex-col gap-6">
        <button
          type="button"
          onClick={() => {
            navigate('landing');
            setDrawerOpen(false);
          }}
          className="flex items-center gap-2 px-2 py-1 text-left rounded-lg hover:bg-surface-container transition-colors"
        >
          <BrandLogo size={28} />
          <span className="font-headline text-[18px] font-semibold tracking-tight text-on-surface whitespace-nowrap">
            ViralPilot AI
          </span>
        </button>

        <nav aria-label="Studio navigation" className="flex flex-col gap-1">
          {PRIMARY_NAV.map((item) => {
            const Icon = item.icon;
            const active = route === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => {
                  navigate(item.id);
                  setDrawerOpen(false);
                }}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-[14px] font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-primary-container text-on-primary-container'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                }`}
              >
                <Icon className="w-[18px] h-[18px] shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="pt-4 border-t border-outline-variant flex flex-col gap-1">
          {SECONDARY_NAV.map((item) => {
            const Icon = item.icon;
            const active = route === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => {
                  navigate(item.id);
                  setDrawerOpen(false);
                }}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-[14px] font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-primary-container text-on-primary-container'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                }`}
              >
                <Icon className="w-[18px] h-[18px] shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="p-4 rounded-2xl bg-surface-container border border-outline-variant flex flex-col gap-2.5">
          <div className="flex items-center justify-between text-[12px]">
            <span className="font-medium text-on-surface-variant">AI credits</span>
            <span className="font-mono font-medium text-primary tabular-nums">
              {creditsRemaining.toLocaleString()} left
            </span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
            <div
              className="h-full rounded-full bg-primary transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
          <button
            type="button"
            onClick={() => {
              navigate('pricing');
              setDrawerOpen(false);
            }}
            className="text-left text-[12px] font-medium text-secondary hover:underline"
          >
            {planId === 'agency' ? 'Manage Agency plan' : 'Upgrade to Agency'} →
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            navigate('profile');
            setDrawerOpen(false);
          }}
          className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-surface-container transition-colors text-left"
        >
          <SafeImage src={user.avatar} alt={user.name} className="w-9 h-9 rounded-full object-cover shrink-0" />
          <div className="min-w-0">
            <p className="text-[13px] font-medium text-on-surface truncate">{user.name}</p>
            <p className="text-[12px] text-on-surface-variant truncate">{PLAN_META[planId].name}</p>
          </div>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-surface text-on-surface">
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-outline-variant bg-surface-container-low p-4 min-h-screen sticky top-0 h-screen overflow-y-auto">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-scrim/70 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[82vw] bg-surface-container-low border-r border-outline-variant p-4 h-full overflow-y-auto">
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation menu"
              className="absolute top-4 right-4 p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
            >
              <X className="w-5 h-5" />
            </button>
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 pb-20 lg:pb-0">
        <header className="sticky top-0 z-30 min-h-16 px-4 sm:px-6 py-2.5 border-b border-outline-variant bg-surface/85 backdrop-blur-md flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 -ml-1 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0 flex-1 flex flex-wrap items-center justify-between gap-3">{header}</div>
          </div>
        </header>

        <main className="flex-1 w-full">{children}</main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 h-16 px-2 border-t border-outline-variant bg-surface-container-low/95 backdrop-blur-md grid grid-cols-4 items-center"
      >
        <button
          type="button"
          onClick={() => navigate('dashboard')}
          className={`flex flex-col items-center justify-center gap-0.5 py-1 ${
            route === 'dashboard' ? 'text-primary' : 'text-on-surface-variant'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[11px] font-medium">Home</span>
        </button>
        <button
          type="button"
          onClick={() => navigate('script')}
          className={`flex flex-col items-center justify-center gap-0.5 py-1 ${
            ['script', 'captions', 'ideas', 'thumbnail', 'mobile'].includes(route)
              ? 'text-primary'
              : 'text-on-surface-variant'
          }`}
        >
          <Sparkles className="w-5 h-5" />
          <span className="text-[11px] font-medium">Create</span>
        </button>
        <button
          type="button"
          onClick={() => navigate('calendar')}
          className={`flex flex-col items-center justify-center gap-0.5 py-1 ${
            route === 'calendar' ? 'text-primary' : 'text-on-surface-variant'
          }`}
        >
          <CalendarDays className="w-5 h-5" />
          <span className="text-[11px] font-medium">Calendar</span>
        </button>
        <button
          type="button"
          onClick={() => navigate('profile')}
          className={`flex flex-col items-center justify-center gap-0.5 py-1 ${
            route === 'profile' ? 'text-primary' : 'text-on-surface-variant'
          }`}
        >
          <User className="w-5 h-5" />
          <span className="text-[11px] font-medium">Profile</span>
        </button>
      </nav>
    </div>
  );
}
