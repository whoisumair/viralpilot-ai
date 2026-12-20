import { useState } from 'react';
import { Loader2, Sparkles } from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import { StudioShell } from '../components/StudioShell';
import { SafeImage } from '../components/SafeImage';
import { ASSETS } from '../data/assets';

export function MobileExperiencePage() {
  const { navigate, user, creditsRemaining, calendarPosts, projects, deductCredits, showToast } = useStudio();
  const [topic, setTopic] = useState('3 AI hooks for TikTok growth');
  const [mode, setMode] = useState<'Script' | 'Caption' | 'Idea'>('Script');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{ label: string; text: string; tip: string }>({
    label: 'Instant hook',
    text: '"Stop scrolling if your TikToks stall at 200 views—use these 3 opening frames instead."',
    tip: 'Deliver this hook over a fast visual jump-cut in the first 2 seconds.',
  });

  const handleGenerate = async () => {
    setError('');
    if (!topic.trim()) {
      setError('Enter a topic to generate.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/ai/quick', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, mode, brandVoice: user.brandVoice }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate content.');
      }
      setResult(data);
      deductCredits(3, `Mobile One-Tap Studio · ${mode}`);
      showToast(`Generated fresh mobile ${mode.toLowerCase()}!`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reach AI service.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <StudioShell
      header={
        <>
          <h1 className="font-headline text-[20px] font-semibold text-on-surface whitespace-nowrap">
            Mobile Studio
          </h1>
          <span className="font-mono text-[12px] text-primary tabular-nums whitespace-nowrap">
            {creditsRemaining.toLocaleString()} credits
          </span>
        </>
      }
    >
      <div className="p-4 sm:p-6 max-w-md mx-auto flex flex-col gap-6">
        {/* Greeting */}
        <section className="flex flex-col gap-1">
          <p className="text-[12px] font-medium text-primary">Good morning, {user.name.split(' ')[0]}</p>
          <h2 className="font-headline text-[28px] leading-[1.15] font-bold text-on-surface">
            Create your next viral post.
          </h2>
        </section>

        {/* One-Tap Quick Generate Card */}
        <section className="p-5 rounded-2xl bg-surface-container border border-outline-variant flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="font-headline text-[16px] font-semibold text-on-surface">One-Tap Studio</span>
            <span className="font-mono text-[12px] text-secondary tabular-nums">3 credits</span>
          </div>

          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            aria-label="Topic"
            placeholder="What are you posting today?"
            className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[14px]"
          />

          <div className="grid grid-cols-3 gap-2">
            {(['Script', 'Caption', 'Idea'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`py-2 rounded-lg text-[13px] font-medium transition-colors ${
                  mode === m
                    ? 'bg-primary-container text-on-primary-container'
                    : 'bg-surface-container-low text-on-surface-variant border border-outline-variant hover:text-on-surface'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleGenerate}
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 min-h-11 rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary disabled:opacity-60 text-[14px] font-medium transition-colors"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            <span>{loading ? 'Generating...' : 'Generate Now'}</span>
          </button>

          {error && <p className="text-[12px] text-error">{error}</p>}

          <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col gap-1.5">
            <p className="text-[11px] font-medium text-primary">{result.label}</p>
            <p className="text-[14px] leading-relaxed text-on-surface">{result.text}</p>
            {result.tip && <p className="text-[12px] text-on-surface-variant pt-1">{result.tip}</p>}
          </div>
        </section>

        {/* Mobile Stats */}
        <section className="grid grid-cols-2 gap-3">
          <article className="p-4 rounded-2xl bg-surface-container border border-outline-variant">
            <p className="text-[12px] text-on-surface-variant">Weekly Reach</p>
            <p className="font-headline text-[22px] font-semibold text-on-surface tabular-nums">318.4K</p>
            <span className="font-mono text-[12px] text-success tabular-nums">+22.4%</span>
          </article>
          <article className="p-4 rounded-2xl bg-surface-container border border-outline-variant">
            <p className="text-[12px] text-on-surface-variant">Scheduled</p>
            <p className="font-headline text-[22px] font-semibold text-on-surface tabular-nums">
              {calendarPosts.length} posts
            </p>
            <span className="text-[12px] text-warning">Today 5:00 PM</span>
          </article>
        </section>

        {/* Recent Creations */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="font-headline text-[16px] font-semibold text-on-surface">Recent Projects</h3>
            <button
              type="button"
              onClick={() => navigate('projects')}
              className="text-[12px] font-medium text-primary hover:underline"
            >
              See all
            </button>
          </div>
          {projects.slice(0, 2).map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() =>
                navigate(
                  p.type === 'script'
                    ? 'script'
                    : p.type === 'caption'
                      ? 'captions'
                      : p.type === 'idea'
                        ? 'ideas'
                        : 'thumbnail',
                  { activeProjectId: p.id }
                )
              }
              className="flex items-center gap-3 p-3.5 rounded-2xl bg-surface-container border border-outline-variant text-left hover:border-primary/40 transition-colors"
            >
              <SafeImage
                src={p.image || ASSETS.thumbnailAlt2}
                alt={p.title}
                className="w-12 h-12 rounded-xl object-cover shrink-0 border border-outline-variant"
              />
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-medium text-on-surface truncate">{p.title}</p>
                <p className="text-[12px] text-on-surface-variant truncate">
                  {p.platform} · {p.status}
                </p>
              </div>
            </button>
          ))}
        </section>
      </div>
    </StudioShell>
  );
}
