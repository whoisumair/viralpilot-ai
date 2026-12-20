import { useEffect, useState } from 'react';
import {
  AlertCircle,
  BookmarkPlus,
  CheckCircle2,
  Copy,
  Loader2,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { ScriptOutput } from '../types';
import { useStudio } from '../context/StudioContext';
import { StudioShell } from '../components/StudioShell';

const PLATFORMS = ['YouTube Shorts', 'TikTok', 'Instagram Reels', 'Facebook Video'];

const INITIAL_SCRIPT: ScriptOutput = {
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
};

export function ScriptGeneratorPage() {
  const {
    navigate,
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

  const [platform, setPlatform] = useState(user.defaultPlatform || 'YouTube Shorts');
  const [niche, setNiche] = useState('Creator Productivity & AI');
  const [duration, setDuration] = useState('45 seconds');
  const [language, setLanguage] = useState(user.language || 'English (US)');
  const [tone, setTone] = useState('Sharp & Energetic');
  const [topic, setTopic] = useState('5 AI tools that cut short-form video editing time by 80%');
  const [script, setScript] = useState<ScriptOutput>(INITIAL_SCRIPT);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [statusNote, setStatusNote] = useState('Ready · Predicted Hook Retention: 94%');

  useEffect(() => {
    if (prefillTopic) {
      setTopic(prefillTopic);
      setPrefillTopic('');
    }
  }, [prefillTopic, setPrefillTopic]);

  useEffect(() => {
    if (!activeProjectId) return;
    const found = projects.find((p) => p.id === activeProjectId && p.type === 'script');
    if (found?.content) {
      const c = found.content as Partial<ScriptOutput>;
      if (c.hook && Array.isArray(c.scenes) && c.cta) {
        setScript({
          title: c.title || found.title,
          hookType: c.hookType || 'Curiosity Gap',
          hook: c.hook,
          predictedRetention: c.predictedRetention ?? found.viralScore ?? 92,
          scenes: c.scenes,
          cta: c.cta,
        });
        setPlatform(found.platform || platform);
        setTopic(found.title);
        setStatusNote(`Loaded "${found.title}" from My Projects`);
      }
      setActiveProjectId(null);
    }
  }, [activeProjectId, projects, setActiveProjectId, platform]);

  const handleGenerate = async () => {
    setError('');
    if (!topic.trim()) {
      setError('Please enter a topic or keyword before generating.');
      return;
    }
    setLoading(true);
    setStatusNote('Generating fresh hook & retention beats...');
    try {
      const res = await fetch('/api/ai/script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          platform,
          niche,
          duration,
          language,
          tone,
          topic,
          brandVoice: user.brandVoice,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate script.');
      }
      setScript(data as ScriptOutput);
      deductCredits(5, `AI Viral Script · ${platform}`);
      setStatusNote(`Script generated · Predicted Hook Retention: ${data.predictedRetention}%`);
      showToast('Fresh viral script generated!');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to reach AI service.';
      setError(msg);
      setStatusNote('Generation failed — please check the error below.');
    } finally {
      setLoading(false);
    }
  };

  const buildFullText = () => {
    const scenesText = script.scenes
      .map((s, i) => `SCENE ${i + 1} (${s.timeRange})\nVisual: ${s.visualCue}\n${s.dialogue}`)
      .join('\n\n');
    return `${script.title}\n\nHOOK (${script.hookType})\n${script.hook}\n\n${scenesText}\n\nCTA\n${script.cta}`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildFullText());
      showToast('Full script copied to clipboard.');
    } catch {
      showToast('Unable to access clipboard.', 'error');
    }
  };

  const handleSave = () => {
    saveProject({
      type: 'script',
      title: script.title || topic,
      platform,
      subtitle: `${duration} · "${script.hook.slice(0, 48)}..."`,
      status: 'Draft',
      viralScore: script.predictedRetention,
      content: { ...script },
    });
    setStatusNote('Saved to My Projects.');
  };

  return (
    <StudioShell
      header={
        <>
          <div className="flex items-center gap-3 min-w-0">
            <h1 className="font-headline text-[19px] sm:text-[22px] font-semibold text-on-surface truncate">
              AI Viral Script Generator
            </h1>
            <span className="hidden sm:inline font-mono text-[12px] text-primary tabular-nums whitespace-nowrap">
              5 credits / run
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-9 rounded-xl bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest text-[13px] font-medium transition-colors whitespace-nowrap"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-9 rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary text-[13px] font-medium transition-colors whitespace-nowrap"
            >
              <BookmarkPlus className="w-3.5 h-3.5" />
              <span>Save Project</span>
            </button>
          </div>
        </>
      }
    >
      <div className="p-4 sm:p-6 max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Controls */}
        <section className="lg:col-span-4 p-5 sm:p-6 rounded-2xl bg-surface-container border border-outline-variant flex flex-col gap-4">
          <h2 className="font-headline text-[18px] font-semibold text-on-surface">Script Parameters</h2>

          <div className="flex flex-col gap-1.5">
            <span className="text-[13px] font-medium text-on-surface">Target platform</span>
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
            <span className="text-[13px] font-medium text-on-surface">Content niche</span>
            <select
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[14px]"
            >
              <option>Creator Productivity &amp; AI</option>
              <option>Tech Reviews &amp; Setups</option>
              <option>Personal Finance</option>
              <option>Fitness &amp; Habits</option>
              <option>Business &amp; Marketing</option>
            </select>
          </label>

          <div className="grid grid-cols-2 gap-2.5">
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-medium text-on-surface">Duration</span>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[13px]"
              >
                <option>30 seconds</option>
                <option>45 seconds</option>
                <option>60 seconds</option>
                <option>3 minutes</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-medium text-on-surface">Language</span>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[13px]"
              >
                <option>English (US)</option>
                <option>Spanish</option>
                <option>French</option>
                <option>German</option>
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-medium text-on-surface">Tone</span>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[14px]"
            >
              <option>Sharp &amp; Energetic</option>
              <option>Storytelling &amp; Calm</option>
              <option>Bold &amp; Contrarian</option>
              <option>Educational</option>
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-medium text-on-surface">Topic or keyword</span>
            <textarea
              rows={3}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[14px]"
            />
          </label>

          <button
            type="button"
            onClick={handleGenerate}
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-11 rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary disabled:opacity-60 text-[14px] font-medium transition-colors"
          >
            {loading ? <Loader2 className="w-[18px] h-[18px] animate-spin" /> : <Sparkles className="w-[18px] h-[18px]" />}
            <span>{loading ? 'Generating Script...' : 'Generate Viral Script'}</span>
          </button>
        </section>

        {/* Right Editable Workspace */}
        <section className="lg:col-span-8 flex flex-col gap-4">
          {/* Status Banner */}
          <div className="px-4 py-3 rounded-2xl bg-surface-container border border-outline-variant flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              {error ? (
                <AlertCircle className="w-[18px] h-[18px] text-error shrink-0" />
              ) : loading ? (
                <Loader2 className="w-[18px] h-[18px] text-primary animate-spin shrink-0" />
              ) : (
                <CheckCircle2 className="w-[18px] h-[18px] text-success shrink-0" />
              )}
              <span className={`text-[13px] truncate ${error ? 'text-error' : 'text-on-surface'}`}>
                {error || statusNote}
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleGenerate}
                disabled={loading}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-container-highest text-[12px] font-medium transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Regenerate</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('captions', { prefillTopic: script.title || topic })}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-surface-container-high text-secondary hover:bg-surface-container-highest text-[12px] font-medium transition-colors whitespace-nowrap"
              >
                <span>Generate Captions →</span>
              </button>
            </div>
          </div>

          {/* Hook */}
          <article className="p-5 sm:p-6 rounded-2xl bg-surface-container border border-outline-variant flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-[17px] font-semibold text-on-surface">01. Viral Hook (0:00 – 0:03)</h2>
              <span className="font-mono text-[12px] text-primary">{script.hookType}</span>
            </div>
            <textarea
              rows={2}
              value={script.hook}
              onChange={(e) => setScript((prev) => ({ ...prev, hook: e.target.value }))}
              aria-label="Viral Hook"
              className="w-full p-4 rounded-xl bg-surface-container-low border border-outline-variant focus:border-primary text-[15px] leading-relaxed text-on-surface"
            />
          </article>

          {/* Scenes */}
          <article className="p-5 sm:p-6 rounded-2xl bg-surface-container border border-outline-variant flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-[17px] font-semibold text-on-surface">02. Script &amp; Scene Beats</h2>
              <span className="text-[12px] text-on-surface-variant">Click any block to edit</span>
            </div>

            <div className="flex flex-col gap-3">
              {script.scenes.map((scene, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col gap-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                    <span className="font-mono font-medium text-secondary">
                      Scene {idx + 1} · {scene.timeRange}
                    </span>
                    <span className="text-outline">Visual: {scene.visualCue}</span>
                  </div>
                  <textarea
                    rows={2}
                    value={scene.dialogue}
                    onChange={(e) =>
                      setScript((prev) => ({
                        ...prev,
                        scenes: prev.scenes.map((s, i) => (i === idx ? { ...s, dialogue: e.target.value } : s)),
                      }))
                    }
                    aria-label={`Scene ${idx + 1} dialogue`}
                    className="w-full bg-transparent text-[14px] leading-relaxed text-on-surface focus:outline-none resize-none"
                  />
                </div>
              ))}
            </div>
          </article>

          {/* CTA */}
          <article className="p-5 sm:p-6 rounded-2xl bg-surface-container border border-outline-variant flex flex-col gap-3">
            <h2 className="font-headline text-[17px] font-semibold text-on-surface">03. Call to Action</h2>
            <textarea
              rows={2}
              value={script.cta}
              onChange={(e) => setScript((prev) => ({ ...prev, cta: e.target.value }))}
              aria-label="Call to action"
              className="w-full p-4 rounded-xl bg-surface-container-low border border-outline-variant focus:border-primary text-[14px] leading-relaxed text-on-surface"
            />
          </article>
        </section>
      </div>
    </StudioShell>
  );
}
