import { useEffect, useState } from 'react';
import { AlertCircle, Copy, Loader2, Sparkles } from 'lucide-react';
import { CaptionsOutput } from '../types';
import { useStudio } from '../context/StudioContext';
import { StudioShell } from '../components/StudioShell';

const PLATFORMS = ['Instagram Reels', 'TikTok', 'YouTube Shorts', 'Facebook'];

const INITIAL_CAPTIONS: CaptionsOutput = {
  variations: [
    {
      label: 'Variation 1 · High Save Rate',
      caption:
        'Built a clutter-free 2026 studio that cuts my filming setup to 90 seconds. Drop "GEAR" below if you want the full breakdown link.',
    },
    {
      label: 'Variation 2 · Story Hook',
      caption:
        'Used to spend half my morning fixing cables and lighting before hitting record. Swapped to this 3-tool AI + desk workflow and never looked back. Which part of your setup slows you down?',
    },
    {
      label: 'Variation 3 · Short & Minimal',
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
};

export function CaptionGeneratorPage() {
  const {
    user,
    prefillTopic,
    setPrefillTopic,
    activeProjectId,
    setActiveProjectId,
    projects,
    saveProject,
    deductCredits,
    showToast,
  } = useStudio();

  const [topic, setTopic] = useState(
    'Behind the scenes of my 2026 minimalist creator desk setup and 3 AI tools I use daily.'
  );
  const [platform, setPlatform] = useState('Instagram Reels');
  const [tone, setTone] = useState('Conversational & Punchy');
  const [output, setOutput] = useState<CaptionsOutput>(INITIAL_CAPTIONS);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (prefillTopic) {
      setTopic(prefillTopic);
      setPrefillTopic('');
    }
  }, [prefillTopic, setPrefillTopic]);

  useEffect(() => {
    if (!activeProjectId) return;
    const found = projects.find((p) => p.id === activeProjectId && p.type === 'caption');
    if (found?.content) {
      const c = found.content as Partial<CaptionsOutput & { topic?: string }>;
      if (Array.isArray(c.variations) && Array.isArray(c.hashtags)) {
        setOutput({ variations: c.variations, hashtags: c.hashtags });
        if (c.topic) setTopic(c.topic);
        setPlatform(found.platform || platform);
      }
      setActiveProjectId(null);
    }
  }, [activeProjectId, projects, setActiveProjectId, platform]);

  const handleGenerate = async () => {
    setError('');
    if (!topic.trim()) {
      setError('Please describe your post topic or video summary.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/ai/captions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          platform,
          tone,
          language: user.language,
          brandVoice: user.brandVoice,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate captions.');
      }
      setOutput(data as CaptionsOutput);
      deductCredits(3, `Caption & Hashtag Batch · ${platform}`);
      showToast('Generated 3 fresh caption variations.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reach AI service.');
    } finally {
      setLoading(false);
    }
  };

  const copyText = async (text: string, msg: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(msg);
    } catch {
      showToast('Clipboard unavailable.', 'error');
    }
  };

  const handleSaveBatch = (label: string, caption: string) => {
    saveProject({
      type: 'caption',
      title: topic.slice(0, 48) || label,
      platform,
      subtitle: `${output.variations.length} variations + ${output.hashtags.length} smart hashtags`,
      status: 'Draft',
      content: { topic, variations: output.variations, hashtags: output.hashtags, primaryCaption: caption },
    });
  };

  return (
    <StudioShell
      header={
        <>
          <div className="flex items-center gap-3 min-w-0">
            <h1 className="font-headline text-[19px] sm:text-[22px] font-semibold text-on-surface truncate">
              AI Caption &amp; Hashtag Generator
            </h1>
            <span className="hidden sm:inline font-mono text-[12px] text-secondary tabular-nums whitespace-nowrap">
              3 credits / run
            </span>
          </div>
          <button
            type="button"
            onClick={() => copyText(output.hashtags.join(' '), 'All hashtags copied!')}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-9 rounded-xl bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest text-[13px] font-medium transition-colors whitespace-nowrap"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Copy All Tags</span>
          </button>
        </>
      }
    >
      <div className="p-4 sm:p-6 max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls */}
        <section className="lg:col-span-4 p-5 sm:p-6 rounded-2xl bg-surface-container border border-outline-variant flex flex-col gap-4">
          <h2 className="font-headline text-[18px] font-semibold text-on-surface">Caption Brief</h2>

          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-medium text-on-surface">Post topic or video summary</span>
            <textarea
              rows={3}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[14px]"
            />
          </label>

          <div className="flex flex-col gap-1.5">
            <span className="text-[13px] font-medium text-on-surface">Platform</span>
            <div className="grid grid-cols-2 gap-1.5">
              {PLATFORMS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPlatform(p)}
                  className={`px-3 py-2 rounded-xl text-[12px] font-medium transition-colors whitespace-nowrap ${
                    platform === p
                      ? 'bg-primary-container text-on-primary-container'
                      : 'bg-surface-container-low text-on-surface-variant border border-outline-variant hover:text-on-surface'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-medium text-on-surface">Caption tone</span>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[14px]"
            >
              <option>Conversational &amp; Punchy</option>
              <option>Story-Driven</option>
              <option>Educational &amp; Direct</option>
              <option>Witty &amp; Relatable</option>
            </select>
          </label>

          <button
            type="button"
            onClick={handleGenerate}
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-11 rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary disabled:opacity-60 text-[14px] font-medium transition-colors"
          >
            {loading ? <Loader2 className="w-[18px] h-[18px] animate-spin" /> : <Sparkles className="w-[18px] h-[18px]" />}
            <span>{loading ? 'Generating...' : 'Generate Captions & Tags'}</span>
          </button>

          {error && (
            <div className="p-3 rounded-xl bg-error-container/40 border border-error/40 flex items-start gap-2 text-[12px] text-error">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}
        </section>

        {/* Results */}
        <section className="lg:col-span-8 flex flex-col gap-5">
          <div className="flex flex-col gap-4">
            <h2 className="font-headline text-[18px] font-semibold text-on-surface">Caption Variations</h2>

            {output.variations.map((v, idx) => (
              <article
                key={idx}
                className="p-5 sm:p-6 rounded-2xl bg-surface-container border border-outline-variant flex flex-col gap-4"
              >
                <div className="flex items-center justify-between gap-2 text-[12px]">
                  <span className={`font-medium ${idx === 0 ? 'text-primary' : idx === 1 ? 'text-secondary' : 'text-on-surface-variant'}`}>
                    {v.label}
                  </span>
                  <span className="font-mono text-outline tabular-nums">{v.caption.length} chars</span>
                </div>
                <p className="text-[14px] leading-relaxed text-on-surface">{v.caption}</p>
                <div className="flex items-center justify-end gap-2 pt-3 border-t border-outline-variant">
                  <button
                    type="button"
                    onClick={() => copyText(`${v.caption}\n\n${output.hashtags.join(' ')}`, 'Caption & tags copied!')}
                    className="px-4 py-1.5 rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-container-highest text-[13px] font-medium transition-colors"
                  >
                    Copy
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSaveBatch(v.label, v.caption)}
                    className="px-4 py-1.5 rounded-lg bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary text-[13px] font-medium transition-colors"
                  >
                    Save
                  </button>
                </div>
              </article>
            ))}
          </div>

          <article className="p-5 sm:p-6 rounded-2xl bg-surface-container border border-outline-variant flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-headline text-[18px] font-semibold text-on-surface">Smart Hashtag Cluster</h2>
                <p className="text-[13px] text-on-surface-variant">
                  Click any tag to copy it, or copy the full balanced set.
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyText(output.hashtags.join(' '), 'All tags copied to clipboard!')}
                className="px-3.5 py-1.5 rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-container-highest text-[13px] font-medium transition-colors"
              >
                Copy All Tags
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {output.hashtags.map((tag, idx) => (
                <button
                  key={`${tag}-${idx}`}
                  type="button"
                  onClick={() => copyText(tag, `Copied ${tag}`)}
                  className={`px-3 py-1.5 rounded-lg bg-surface-container-low border border-outline-variant hover:border-primary font-mono text-[12px] transition-colors ${
                    idx < 2 ? 'text-secondary' : idx < 4 ? 'text-primary' : 'text-on-surface-variant'
                  }`}
                >
                  {tag.startsWith('#') ? tag : `#${tag}`}
                </button>
              ))}
            </div>
          </article>
        </section>
      </div>
    </StudioShell>
  );
}
