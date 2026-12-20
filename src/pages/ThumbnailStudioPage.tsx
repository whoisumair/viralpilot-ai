import { useEffect, useRef, useState } from 'react';
import { AlertCircle, Download, Loader2, RefreshCw, Save, Sparkles } from 'lucide-react';
import { ThumbnailConcept } from '../types';
import { useStudio } from '../context/StudioContext';
import { THUMBNAIL_BACKDROPS } from '../data/assets';
import { StudioShell } from '../components/StudioShell';
import { SafeImage } from '../components/SafeImage';

type AspectRatio = '16:9' | '9:16' | '1:1';
type StylePreset = 'Tech Editorial' | 'High Contrast' | 'Minimalist 3D' | 'Creator Vlog';
type BackdropKey = 'hero' | 'mic' | 'rig';

const DIMENSIONS: Record<AspectRatio, { w: number; h: number; label: string }> = {
  '16:9': { w: 1280, h: 720, label: '1280 × 720 px' },
  '9:16': { w: 720, h: 1280, label: '720 × 1280 px' },
  '1:1': { w: 1080, h: 1080, label: '1080 × 1080 px' },
};

const PRESET_TINT: Record<StylePreset, string> = {
  'Tech Editorial': 'rgba(124, 58, 237, 0.28)',
  'High Contrast': 'rgba(2, 103, 184, 0.34)',
  'Minimalist 3D': 'rgba(210, 187, 255, 0.20)',
  'Creator Vlog': 'rgba(255, 183, 132, 0.24)',
};

export function ThumbnailStudioPage() {
  const { user, activeProjectId, setActiveProjectId, projects, saveProject, deductCredits, showToast } = useStudio();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [prompt, setPrompt] = useState(
    'Futuristic creator studio desk with glowing holographic AI timeline floating in mid-air, dramatic violet and cool blue rim lighting, ultra sharp editorial look.'
  );
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [stylePreset, setStylePreset] = useState<StylePreset>('Tech Editorial');
  const [backdropKey, setBackdropKey] = useState<BackdropKey>('hero');
  const [headlineText, setHeadlineText] = useState('80% FASTER EDITS');
  const [subtextBadge, setSubtextBadge] = useState('AI PIPELINE');
  const [visualDirection, setVisualDirection] = useState(
    'Strong violet rim lighting contrasting against deep obsidian desk shadows; bold focal title positioned left of frame.'
  );
  const [estimatedCtr, setEstimatedCtr] = useState('11.4%');
  const [accentHex, setAccentHex] = useState('#D2BBFF');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!activeProjectId) return;
    const found = projects.find((p) => p.id === activeProjectId && p.type === 'thumbnail');
    if (found?.content) {
      const c = found.content as Partial<{
        prompt: string;
        headlineText: string;
        subtextBadge: string;
        baseImageKey: BackdropKey;
        aspectRatio: AspectRatio;
        stylePreset: StylePreset;
        estimatedCtr: string;
      }>;
      if (c.prompt) setPrompt(c.prompt);
      if (c.headlineText) setHeadlineText(c.headlineText);
      if (c.subtextBadge) setSubtextBadge(c.subtextBadge);
      if (c.baseImageKey && c.baseImageKey in THUMBNAIL_BACKDROPS) setBackdropKey(c.baseImageKey);
      if (c.aspectRatio && c.aspectRatio in DIMENSIONS) setAspectRatio(c.aspectRatio);
      if (c.stylePreset && c.stylePreset in PRESET_TINT) setStylePreset(c.stylePreset);
      if (c.estimatedCtr) setEstimatedCtr(c.estimatedCtr);
      setActiveProjectId(null);
    }
  }, [activeProjectId, projects, setActiveProjectId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { w, h } = DIMENSIONS[aspectRatio];
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const drawOverlay = () => {
      // Subtle color grade tint
      ctx.fillStyle = PRESET_TINT[stylePreset];
      ctx.fillRect(0, 0, w, h);

      // Contrast scrim for legible typography
      const grad = ctx.createLinearGradient(0, h, 0, 0);
      grad.addColorStop(0, 'rgba(14, 14, 20, 0.88)');
      grad.addColorStop(0.55, 'rgba(14, 14, 20, 0.36)');
      grad.addColorStop(1, 'rgba(14, 14, 20, 0.14)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      const pad = Math.round(Math.min(w, h) * 0.075);

      // Kicker label
      if (subtextBadge.trim()) {
        ctx.font = `600 ${Math.round(Math.min(w, h) * 0.036)}px "Red Hat Mono", monospace`;
        const badgeText = subtextBadge.trim().toUpperCase();
        ctx.fillStyle = accentHex;
        ctx.fillText(badgeText, pad, h - pad - Math.round(Math.min(w, h) * 0.18));
      }

      // Main headline wrapped neatly
      const fontSize = Math.round(Math.min(w, h) * (aspectRatio === '9:16' ? 0.105 : 0.095));
      ctx.font = `700 ${fontSize}px "Hubot Sans", system-ui, sans-serif`;
      ctx.fillStyle = '#FFFFFF';
      const maxWidth = w - pad * 2;
      const words = headlineText.trim().split(/\s+/).filter(Boolean);
      const lines: string[] = [];
      let current = '';
      for (const word of words) {
        const test = current ? `${current} ${word}` : word;
        if (ctx.measureText(test).width > maxWidth && current) {
          lines.push(current);
          current = word;
        } else {
          current = test;
        }
      }
      if (current) lines.push(current);

      const lineHeight = fontSize * 1.08;
      const startY = h - pad - (lines.length - 1) * lineHeight;
      ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
      ctx.shadowBlur = 24;
      lines.slice(0, 3).forEach((line, idx) => {
        ctx.fillText(line, pad, startY + idx * lineHeight);
      });
      ctx.shadowBlur = 0;

      // Subtle frame hairline
      ctx.strokeStyle = 'rgba(210, 187, 255, 0.25)';
      ctx.lineWidth = 4;
      ctx.strokeRect(2, 2, w - 4, h - 4);
    };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      // Cover fit
      const scale = Math.max(w / img.width, h / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
      drawOverlay();
    };
    img.onerror = () => {
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, '#1B1B22');
      bg.addColorStop(1, '#332E3E');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      drawOverlay();
    };
    img.src = THUMBNAIL_BACKDROPS[backdropKey].src;
  }, [aspectRatio, stylePreset, backdropKey, headlineText, subtextBadge, accentHex]);

  const handleGenerateConcept = async () => {
    setError('');
    if (!prompt.trim()) {
      setError('Describe your thumbnail scene first.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/ai/thumbnail-concept', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          aspectRatio,
          stylePreset,
          brandVoice: user.brandVoice,
        }),
      });
      const data = (await res.json()) as ThumbnailConcept & { error?: string };
      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate thumbnail concept.');
      }
      setHeadlineText(data.headlineText);
      setSubtextBadge(data.subtextBadge);
      setVisualDirection(data.visualDirection);
      setEstimatedCtr(data.estimatedCtr);
      if (data.paletteAccent && /^#[0-9a-f]{3,8}$/i.test(data.paletteAccent)) {
        setAccentHex(data.paletteAccent);
      }
      if (data.baseImageKey && data.baseImageKey in THUMBNAIL_BACKDROPS) {
        setBackdropKey(data.baseImageKey);
      }
      deductCredits(15, `AI Thumbnail Studio · ${aspectRatio} Render`);
      showToast(`Thumbnail concept rendered · Est. CTR ${data.estimatedCtr}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reach AI service.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `viralpilot-thumbnail-${aspectRatio.replace(':', 'x')}.png`;
      link.href = url;
      link.click();
      showToast('Thumbnail PNG downloaded.');
    } catch {
      showToast('Unable to export canvas image.', 'error');
    }
  };

  const handleSave = () => {
    saveProject({
      type: 'thumbnail',
      title: headlineText.trim() || 'AI Thumbnail Concept',
      platform: aspectRatio === '9:16' ? 'TikTok' : aspectRatio === '1:1' ? 'Instagram' : 'YouTube',
      subtitle: `${DIMENSIONS[aspectRatio].label} · Est. CTR ${estimatedCtr}`,
      status: 'Ready',
      image: THUMBNAIL_BACKDROPS[backdropKey].src,
      content: {
        prompt,
        headlineText,
        subtextBadge,
        baseImageKey: backdropKey,
        aspectRatio,
        stylePreset,
        estimatedCtr,
      },
    });
  };

  return (
    <StudioShell
      header={
        <>
          <div className="flex items-center gap-3 min-w-0">
            <h1 className="font-headline text-[19px] sm:text-[22px] font-semibold text-on-surface truncate">
              AI Thumbnail Studio
            </h1>
            <span className="hidden sm:inline font-mono text-[12px] text-primary tabular-nums whitespace-nowrap">
              15 credits / AI concept
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-9 rounded-xl bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest text-[13px] font-medium transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export PNG</span>
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-9 rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary text-[13px] font-medium transition-colors whitespace-nowrap"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save to Projects</span>
            </button>
          </div>
        </>
      }
    >
      <div className="p-4 sm:p-6 max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls */}
        <section className="lg:col-span-4 p-5 sm:p-6 rounded-2xl bg-surface-container border border-outline-variant flex flex-col gap-4">
          <h2 className="font-headline text-[18px] font-semibold text-on-surface">Visual Prompt</h2>

          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-medium text-on-surface">Describe your thumbnail scene</span>
            <textarea
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[13px]"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-medium text-on-surface">Headline overlay</span>
              <input
                type="text"
                value={headlineText}
                onChange={(e) => setHeadlineText(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[13px]"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-medium text-on-surface">Kicker text</span>
              <input
                type="text"
                value={subtextBadge}
                onChange={(e) => setSubtextBadge(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[13px]"
              />
            </label>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-[13px] font-medium text-on-surface">Aspect ratio</span>
            <div className="grid grid-cols-3 gap-1.5">
              {(['16:9', '9:16', '1:1'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setAspectRatio(r)}
                  className={`py-2 rounded-xl font-mono text-[12px] font-medium transition-colors ${
                    aspectRatio === r
                      ? 'bg-primary-container text-on-primary-container'
                      : 'bg-surface-container-low text-on-surface-variant border border-outline-variant hover:text-on-surface'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-[13px] font-medium text-on-surface">Style preset</span>
            <div className="grid grid-cols-2 gap-1.5">
              {(['Tech Editorial', 'High Contrast', 'Minimalist 3D', 'Creator Vlog'] as const).map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setStylePreset(preset)}
                  className={`px-3 py-2 rounded-xl text-[12px] font-medium transition-colors whitespace-nowrap ${
                    stylePreset === preset
                      ? 'bg-surface-container-high text-on-surface border border-primary'
                      : 'bg-surface-container-low text-on-surface-variant border border-outline-variant hover:text-on-surface'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleGenerateConcept}
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-11 rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary disabled:opacity-60 text-[14px] font-medium transition-colors"
          >
            {loading ? <Loader2 className="w-[18px] h-[18px] animate-spin" /> : <Sparkles className="w-[18px] h-[18px]" />}
            <span>{loading ? 'Directing Cover...' : 'Generate AI Concept'}</span>
          </button>

          {error && (
            <div className="p-3 rounded-xl bg-error-container/40 border border-error/40 flex items-start gap-2 text-[12px] text-error">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}
        </section>

        {/* Live Canvas & Variations */}
        <section className="lg:col-span-8 flex flex-col gap-5">
          <div className="p-5 sm:p-6 rounded-2xl bg-surface-container border border-outline-variant flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
              <span className="text-on-surface-variant font-medium">
                Active Canvas · {DIMENSIONS[aspectRatio].label}
              </span>
              <div className="flex items-center gap-3">
                <span className="font-mono text-success tabular-nums">Est. CTR: {estimatedCtr}</span>
                <button
                  type="button"
                  onClick={handleGenerateConcept}
                  disabled={loading}
                  className="inline-flex items-center gap-1 text-on-surface-variant hover:text-on-surface"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Regenerate</span>
                </button>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-outline-variant bg-surface-container-lowest flex items-center justify-center p-2">
              <canvas
                ref={canvasRef}
                className={`rounded-lg ${
                  aspectRatio === '9:16' ? 'max-h-[460px] w-auto' : aspectRatio === '1:1' ? 'max-h-[420px] w-auto' : 'w-full h-auto'
                }`}
              />
            </div>

            <p className="text-[13px] text-on-surface-variant">
              <span className="font-medium text-on-surface">Art direction:</span> {visualDirection}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="font-headline text-[16px] font-semibold text-on-surface">Studio Backdrop Variations</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {(['hero', 'mic', 'rig'] as const).map((key) => {
                const item = THUMBNAIL_BACKDROPS[key];
                const active = backdropKey === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setBackdropKey(key)}
                    className={`group rounded-xl overflow-hidden bg-surface-container text-left transition-colors ${
                      active ? 'border-2 border-primary' : 'border border-outline-variant hover:border-primary/60'
                    }`}
                  >
                    <SafeImage src={item.src} alt={item.label} className="w-full h-28 object-cover" />
                    <div className="px-3 py-2 text-[12px] font-medium text-on-surface">{item.label}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </StudioShell>
  );
}
