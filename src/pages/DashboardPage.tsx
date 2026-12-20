import {
  Clock,
  Film,
  Hash,
  Image as ImageIcon,
  Lightbulb,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { SocialPlatform } from '../types';
import { useStudio } from '../context/StudioContext';
import { StudioShell } from '../components/StudioShell';
import { SafeImage } from '../components/SafeImage';

const PLATFORMS: SocialPlatform[] = ['All', 'YouTube', 'TikTok', 'Instagram', 'Facebook'];

const PLATFORM_DOT: Record<string, string> = {
  YouTube: 'bg-error',
  TikTok: 'bg-secondary',
  Instagram: 'bg-primary',
  Facebook: 'bg-tertiary',
};

const STATUS_STYLE: Record<string, string> = {
  Scheduled: 'text-warning',
  Published: 'text-success',
  Ready: 'text-success',
  Draft: 'text-on-surface-variant',
};

export function DashboardPage() {
  const {
    navigate,
    user,
    creditsRemaining,
    creditsLimit,
    activePlatform,
    setActivePlatform,
    projects,
    calendarPosts,
  } = useStudio();

  const filteredProjects =
    activePlatform === 'All'
      ? projects
      : projects.filter((p) => p.platform.toLowerCase().includes(activePlatform.toLowerCase()));

  const filteredQueue =
    activePlatform === 'All'
      ? calendarPosts
      : calendarPosts.filter((p) => p.platform.toLowerCase() === activePlatform.toLowerCase());

  const scriptsCount = filteredProjects.filter((p) => p.type === 'script').length + 23;
  const firstName = user.name.split(' ')[0] || 'Creator';

  return (
    <StudioShell
      header={
        <>
          <h1 className="font-headline text-[20px] sm:text-[22px] font-semibold text-on-surface whitespace-nowrap">
            Studio Dashboard
          </h1>

          <div className="flex items-center gap-3">
            <div
              className="hidden sm:flex items-center gap-0.5 p-1 rounded-xl bg-surface-container-low border border-outline-variant"
              role="group"
              aria-label="Active platform"
            >
              {PLATFORMS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setActivePlatform(p)}
                  className={`px-3 py-1 rounded-lg text-[12px] font-medium transition-colors whitespace-nowrap ${
                    activePlatform === p
                      ? 'bg-surface-container-high text-on-surface'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => navigate('script')}
              className="inline-flex items-center gap-1.5 px-4 py-2 min-h-10 rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary text-[13px] font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-4 h-4" />
              <span>Quick Create</span>
            </button>
          </div>
        </>
      }
    >
      <div className="p-4 sm:p-6 max-w-6xl w-full mx-auto flex flex-col gap-8">
        {/* Mobile platform filter */}
        <div className="flex sm:hidden items-center gap-1 overflow-x-auto pb-1">
          {PLATFORMS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setActivePlatform(p)}
              className={`px-3 py-1.5 rounded-lg text-[12px] font-medium whitespace-nowrap shrink-0 border ${
                activePlatform === p
                  ? 'bg-surface-container-high text-on-surface border-primary/50'
                  : 'bg-surface-container-low text-on-surface-variant border-outline-variant'
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        {/* Welcome Banner */}
        <section className="flex flex-col md:flex-row md:items-center justify-between gap-6 p-6 rounded-2xl bg-surface-container border border-outline-variant">
          <div className="flex flex-col gap-1.5">
            <p className="text-[13px] font-medium text-primary">Good morning, {firstName}</p>
            <h2 className="font-headline text-[24px] sm:text-[28px] font-semibold text-on-surface">
              Ready to ship your next viral Short?
            </h2>
            <p className="text-[14px] text-on-surface-variant">
              Your retention velocity is up 14% this week across YouTube Shorts and TikTok.
            </p>
          </div>
          <div className="shrink-0 px-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant">
            <p className="text-[12px] text-on-surface-variant">Credits balance</p>
            <p className="font-mono text-[18px] font-medium text-on-surface tabular-nums">
              {creditsRemaining.toLocaleString()}{' '}
              <span className="text-[13px] text-outline">/ {creditsLimit.toLocaleString()}</span>
            </p>
          </div>
        </section>

        {/* Weekly Statistics */}
        <section aria-label="Weekly content statistics" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <article className="p-5 rounded-2xl bg-surface-container border border-outline-variant flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-[13px] text-on-surface-variant">
              <span>Scripts generated</span>
              <Film className="w-[18px] h-[18px] text-primary" />
            </div>
            <p className="font-headline text-[28px] font-semibold text-on-surface tabular-nums">{scriptsCount}</p>
            <span className="font-mono text-[12px] text-success tabular-nums">+18% vs last week</span>
          </article>

          <article className="p-5 rounded-2xl bg-surface-container border border-outline-variant flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-[13px] text-on-surface-variant">
              <span>Avg. hook score</span>
              <Zap className="w-[18px] h-[18px] text-secondary" />
            </div>
            <p className="font-headline text-[28px] font-semibold text-on-surface tabular-nums">9.2 / 10</p>
            <span className="font-mono text-[12px] text-success tabular-nums">+0.6 pts</span>
          </article>

          <article className="p-5 rounded-2xl bg-surface-container border border-outline-variant flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-[13px] text-on-surface-variant">
              <span>Scheduled posts</span>
              <Clock className="w-[18px] h-[18px] text-warning" />
            </div>
            <p className="font-headline text-[28px] font-semibold text-on-surface tabular-nums">
              {calendarPosts.length}
            </p>
            <span className="text-[12px] text-on-surface-variant">Next: Today 5:00 PM</span>
          </article>

          <article className="p-5 rounded-2xl bg-surface-container border border-outline-variant flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-[13px] text-on-surface-variant">
              <span>Est. weekly reach</span>
              <TrendingUp className="w-[18px] h-[18px] text-secondary" />
            </div>
            <p className="font-headline text-[28px] font-semibold text-on-surface tabular-nums">318.4K</p>
            <span className="font-mono text-[12px] text-success tabular-nums">+22.4%</span>
          </article>
        </section>

        {/* Quick Access AI Studios */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-headline text-[18px] font-semibold text-on-surface">AI Creative Studios</h2>
            <span className="text-[12px] text-on-surface-variant">Pick a tool to start generating</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            <button
              type="button"
              onClick={() => navigate('script')}
              className="text-left flex flex-col justify-between gap-5 p-5 rounded-2xl bg-surface-container border border-outline-variant hover:border-primary hover:bg-surface-container-high transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-primary-container/20 border border-primary/30 flex items-center justify-center text-primary">
                <Film className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-headline text-[16px] font-semibold text-on-surface mb-1">Viral Script Generator</h3>
                <p className="text-[13px] text-on-surface-variant">Hooks, beats &amp; CTAs in seconds.</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('captions')}
              className="text-left flex flex-col justify-between gap-5 p-5 rounded-2xl bg-surface-container border border-outline-variant hover:border-secondary hover:bg-surface-container-high transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-secondary-container/20 border border-secondary/30 flex items-center justify-center text-secondary">
                <Hash className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-headline text-[16px] font-semibold text-on-surface mb-1">Caption &amp; Hashtags</h3>
                <p className="text-[13px] text-on-surface-variant">Tone-matched copy &amp; smart tags.</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('ideas')}
              className="text-left flex flex-col justify-between gap-5 p-5 rounded-2xl bg-surface-container border border-outline-variant hover:border-primary hover:bg-surface-container-high transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-primary-container/20 border border-primary/30 flex items-center justify-center text-primary">
                <Lightbulb className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-headline text-[16px] font-semibold text-on-surface mb-1">Content Ideas</h3>
                <p className="text-[13px] text-on-surface-variant">Trending topics for your niche.</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('thumbnail')}
              className="text-left flex flex-col justify-between gap-5 p-5 rounded-2xl bg-surface-container border border-outline-variant hover:border-secondary hover:bg-surface-container-high transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-secondary-container/20 border border-secondary/30 flex items-center justify-center text-secondary">
                <ImageIcon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-headline text-[16px] font-semibold text-on-surface mb-1">Thumbnail Studio</h3>
                <p className="text-[13px] text-on-surface-variant">High-CTR 16:9 &amp; 9:16 covers.</p>
              </div>
            </button>
          </div>
        </section>

        {/* Recent Projects & Publishing Queue */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-[18px] font-semibold text-on-surface">Recent Projects</h2>
              <button
                type="button"
                onClick={() => navigate('projects')}
                className="text-[13px] font-medium text-primary hover:underline"
              >
                View all projects →
              </button>
            </div>

            {filteredProjects.length === 0 ? (
              <div className="p-8 rounded-2xl bg-surface-container border border-outline-variant text-center text-[14px] text-on-surface-variant">
                No projects yet for {activePlatform}. Generate one in any AI studio above.
              </div>
            ) : (
              <div className="flex flex-col gap-2.5">
                {filteredProjects.slice(0, 5).map((proj) => {
                  const Icon =
                    proj.type === 'script'
                      ? Film
                      : proj.type === 'caption'
                        ? Hash
                        : proj.type === 'idea'
                          ? Lightbulb
                          : ImageIcon;
                  const targetRoute =
                    proj.type === 'script'
                      ? 'script'
                      : proj.type === 'caption'
                        ? 'captions'
                        : proj.type === 'idea'
                          ? 'ideas'
                          : 'thumbnail';
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => navigate(targetRoute, { activeProjectId: proj.id })}
                      className="text-left flex items-center justify-between gap-4 p-4 rounded-2xl bg-surface-container border border-outline-variant hover:border-primary/40 hover:bg-surface-container-high transition-colors"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        {proj.image ? (
                          <SafeImage
                            src={proj.image}
                            alt={proj.title}
                            className="w-11 h-11 rounded-xl object-cover shrink-0 border border-outline-variant"
                          />
                        ) : (
                          <div className="w-11 h-11 rounded-xl bg-surface-container-high flex items-center justify-center text-primary shrink-0">
                            <Icon className="w-5 h-5" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <h3 className="text-[15px] font-semibold text-on-surface truncate">{proj.title}</h3>
                          <p className="text-[12px] text-on-surface-variant truncate">
                            {proj.platform} · {proj.type} · Updated {proj.updatedAt}
                          </p>
                        </div>
                      </div>
                      <span className={`text-[12px] font-medium shrink-0 ${STATUS_STYLE[proj.status] ?? 'text-on-surface-variant'}`}>
                        {proj.status}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-[18px] font-semibold text-on-surface">Publishing Queue</h2>
              <button
                type="button"
                onClick={() => navigate('calendar')}
                className="text-[13px] font-medium text-secondary hover:underline"
              >
                Calendar →
              </button>
            </div>
            <div className="p-5 rounded-2xl bg-surface-container border border-outline-variant flex flex-col divide-y divide-outline-variant">
              {filteredQueue.length === 0 ? (
                <p className="text-[13px] text-on-surface-variant">
                  Nothing scheduled for {activePlatform}.
                </p>
              ) : (
                filteredQueue.slice(0, 4).map((post) => (
                  <div key={post.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                    <span
                      className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${PLATFORM_DOT[post.platform] ?? 'bg-primary'}`}
                    />
                    <div className="min-w-0">
                      <p className="text-[13px] font-medium text-on-surface truncate">
                        {post.platform} · {post.dayKey} · {post.time}
                      </p>
                      <p className="text-[12px] text-on-surface-variant truncate">{post.title}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>
      </div>
    </StudioShell>
  );
}
