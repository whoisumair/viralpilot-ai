import { useState } from 'react';
import { AlertCircle, Bookmark, BookmarkCheck, Loader2, Sparkles } from 'lucide-react';
import { ContentIdea } from '../types';
import { useStudio } from '../context/StudioContext';
import { StudioShell } from '../components/StudioShell';

const INITIAL_IDEAS: ContentIdea[] = [
  {
    badge: 'Breakout · +340% Search',
    badgeTone: 'success',
    platform: 'YouTube Shorts',
    title: 'I replaced my $4,000 editing rig with 3 free AI workflows',
    description:
      'Side-by-side speed comparison showing raw footage turning into a captioned, color-graded Short in under 4 minutes.',
    hook: "Don't buy a new camera or hire an editor until you see this 4-minute workflow.",
  },
  {
    badge: 'High Retention',
    badgeTone: 'primary',
    platform: 'TikTok · Reels',
    title: 'The 2-second visual trick that doubles watch time',
    description: 'Teardown of 3 viral intros showing exact frame cuts, audio risers, and subtitle placement.',
    hook: '80% of viewers leave before second 3—fix it with this one framing shift.',
  },
  {
    badge: 'Evergreen Guide',
    badgeTone: 'secondary',
    platform: 'YouTube',
    title: 'My Sunday Night Batching System (30 Videos in 2 Hours)',
    description: 'Step-by-step calendar planning, AI script templating, and automated scheduling walkthrough.',
    hook: 'Here is how I post every single day without filming during the workweek.',
  },
  {
    badge: 'Contrarian Take',
    badgeTone: 'warning',
    platform: 'TikTok · Facebook',
    title: 'Why posting 3x a day is actually hurting your reach',
    description: 'Data-backed breakdown on quality thresholds, hook testing, and audience fatigue.',
    hook: 'I cut my posting schedule in half and my views tripled—here is why.',
  },
];

const TONE_COLOR: Record<ContentIdea['badgeTone'], string> = {
  success: 'text-success',
  primary: 'text-primary',
  secondary: 'text-secondary',
  warning: 'text-warning',
};

export function IdeasGeneratorPage() {
  const { navigate, user, saveProject, deductCredits, showToast } = useStudio();
  const [niche, setNiche] = useState('AI & Creator Tech');
  const [audience, setAudience] = useState('Solo Creators (10K–100K)');
  const [collection, setCollection] = useState('Q4 Viral Hooks');
  const [ideas, setIdeas] = useState<ContentIdea[]>(INITIAL_IDEAS);
  const [savedTitles, setSavedTitles] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleDiscover = async () => {
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/ai/ideas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          niche,
          audience,
          collection,
          language: user.language,
          brandVoice: user.brandVoice,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to discover ideas.');
      }
      if (Array.isArray(data.ideas) && data.ideas.length > 0) {
        setIdeas(data.ideas as ContentIdea[]);
        setSavedTitles(new Set());
        deductCredits(3, `Content Ideas Discovery · ${niche}`);
        showToast('Discovered 4 fresh trending content ideas.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reach AI service.');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveIdea = (idea: ContentIdea) => {
    if (savedTitles.has(idea.title)) return;
    saveProject({
      type: 'idea',
      title: idea.title,
      platform: idea.platform.split('·')[0].trim(),
      subtitle: `Saved to ${collection} collection`,
      status: 'Ready',
      viralScore: 92,
      content: { description: idea.description, hook: idea.hook, collection },
    });
    setSavedTitles((prev) => new Set(prev).add(idea.title));
  };

  return (
    <StudioShell
      header={
        <>
          <div className="flex items-center gap-3 min-w-0">
            <h1 className="font-headline text-[19px] sm:text-[22px] font-semibold text-on-surface truncate">
              AI Content Ideas Discovery
            </h1>
            <span className="hidden sm:inline font-mono text-[12px] text-primary whitespace-nowrap">
              3 credits / refresh
            </span>
          </div>
          <button
            type="button"
            onClick={handleDiscover}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-4 py-2 min-h-10 rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary disabled:opacity-60 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            <span>{loading ? 'Discovering...' : 'Discover New Ideas'}</span>
          </button>
        </>
      }
    >
      <div className="p-4 sm:p-6 max-w-6xl w-full mx-auto flex flex-col gap-6">
        {/* Filter Bar */}
        <section className="p-4 sm:p-5 rounded-2xl bg-surface-container border border-outline-variant grid grid-cols-1 md:grid-cols-3 gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] font-medium text-on-surface-variant">Content niche</span>
            <select
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[14px]"
            >
              <option>AI &amp; Creator Tech</option>
              <option>Productivity &amp; Workflows</option>
              <option>SaaS &amp; Indie Hacking</option>
              <option>Filmmaking &amp; Gear</option>
            </select>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] font-medium text-on-surface-variant">Target audience</span>
            <select
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[14px]"
            >
              <option>Solo Creators (10K–100K)</option>
              <option>Beginner YouTubers</option>
              <option>Marketing Agencies</option>
            </select>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] font-medium text-on-surface-variant">Saved collection</span>
            <select
              value={collection}
              onChange={(e) => setCollection(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[14px]"
            >
              <option>Q4 Viral Hooks</option>
              <option>Shorts Batch — Week 52</option>
              <option>Sponsor-Friendly Formats</option>
            </select>
          </label>
        </section>

        {error && (
          <div className="p-4 rounded-xl bg-error-container/40 border border-error/40 flex items-center gap-2.5 text-[13px] text-error">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Ideas Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {ideas.map((idea) => {
            const isSaved = savedTitles.has(idea.title);
            return (
              <article
                key={idea.title}
                className="flex flex-col justify-between gap-5 p-6 rounded-2xl bg-surface-container border border-outline-variant"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-3 text-[12px]">
                    <span className={`font-medium ${TONE_COLOR[idea.badgeTone]}`}>{idea.badge}</span>
                    <span className="font-mono text-secondary">{idea.platform}</span>
                  </div>
                  <h2 className="font-headline text-[19px] font-semibold text-on-surface leading-snug">
                    &ldquo;{idea.title}&rdquo;
                  </h2>
                  <p className="text-[14px] leading-relaxed text-on-surface-variant">{idea.description}</p>
                  <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant">
                    <p className="text-[11px] font-medium text-primary mb-1">Viral hook</p>
                    <p className="text-[13px] leading-relaxed text-on-surface">&ldquo;{idea.hook}&rdquo;</p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3 pt-4 border-t border-outline-variant">
                  <button
                    type="button"
                    onClick={() => handleSaveIdea(idea)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-container-highest text-[13px] font-medium transition-colors"
                  >
                    {isSaved ? (
                      <BookmarkCheck className="w-4 h-4 text-success" />
                    ) : (
                      <Bookmark className="w-4 h-4" />
                    )}
                    <span>{isSaved ? 'Saved' : 'Save to Collection'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('script', { prefillTopic: idea.title })}
                    className="text-[13px] font-medium text-primary hover:underline whitespace-nowrap"
                  >
                    Write Script →
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </StudioShell>
  );
}
