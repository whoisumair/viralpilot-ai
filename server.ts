import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const app = express();
app.use(express.json({ limit: '2mb' }));

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured. Please check Settings > Secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function handleApiError(res: express.Response, err: unknown) {
  const message = err instanceof Error ? err.message : 'Unexpected server error.';
  console.error('API Error:', message);
  const status = message.includes('GEMINI_API_KEY')
    ? 500
    : message.includes('PERMISSION_DENIED') || message.includes('403')
      ? 403
      : message.includes('RESOURCE_EXHAUSTED') || message.includes('429')
        ? 429
        : 500;
  res.status(status).json({ error: message });
}

function safeJsonParse<T>(raw: string | undefined, fallbackMsg: string): T {
  if (!raw) {
    throw new Error(fallbackMsg);
  }
  const cleaned = raw
    .trim()
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/, '');
  return JSON.parse(cleaned) as T;
}

app.post('/api/ai/script', async (req, res) => {
  try {
    const {
      platform = 'YouTube Shorts',
      niche = 'Creator Productivity & AI',
      duration = '45 seconds',
      language = 'English (US)',
      tone = 'Sharp & Energetic',
      topic = '',
      brandVoice = '',
    } = req.body ?? {};

    if (!String(topic).trim()) {
      res.status(400).json({ error: 'Please enter a topic or keyword.' });
      return;
    }

    const ai = getAiClient();
    const systemInstruction = [
      'You are ViralPilot AI, an elite short-form and long-form video scriptwriter.',
      'Write high-retention scripts with a strong pattern-interrupt hook, crisp scene beats with visual B-roll cues, and a single concrete CTA.',
      brandVoice ? `Apply this creator Brand Voice: ${brandVoice}` : '',
      `Always write in ${language}.`,
    ]
      .filter(Boolean)
      .join(' ');

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: systemInstruction,
      input: `Create a viral ${duration} video script for ${platform} in the niche "${niche}" with a "${tone}" tone about: ${topic}. Provide 3 scene beats.`,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            title: { type: 'string' },
            hookType: { type: 'string', description: 'Short label like Curiosity Gap or Contrarian Opener' },
            hook: { type: 'string' },
            predictedRetention: { type: 'integer', description: 'Estimated retention percentage between 75 and 98' },
            scenes: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  timeRange: { type: 'string' },
                  visualCue: { type: 'string' },
                  dialogue: { type: 'string' },
                },
                required: ['timeRange', 'visualCue', 'dialogue'],
              },
            },
            cta: { type: 'string' },
          },
          required: ['title', 'hookType', 'hook', 'predictedRetention', 'scenes', 'cta'],
        },
      },
    });

    const data = safeJsonParse(interaction.output_text, 'No script returned from AI.');
    res.json(data);
  } catch (err) {
    handleApiError(res, err);
  }
});

app.post('/api/ai/captions', async (req, res) => {
  try {
    const {
      topic = '',
      platform = 'Instagram Reels',
      tone = 'Conversational & Punchy',
      language = 'English (US)',
      brandVoice = '',
    } = req.body ?? {};

    if (!String(topic).trim()) {
      res.status(400).json({ error: 'Please describe your post topic.' });
      return;
    }

    const ai = getAiClient();
    const systemInstruction = [
      'You are ViralPilot AI, a social media strategist specializing in platform-native captions and high-reach hashtag clusters.',
      brandVoice ? `Apply this creator Brand Voice: ${brandVoice}` : '',
      `Write in ${language}.`,
    ]
      .filter(Boolean)
      .join(' ');

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: systemInstruction,
      input: `Generate 3 distinct caption variations (labeled e.g. "High Save Rate", "Story Hook", "Short & Minimal") and 8 relevant hashtags (each starting with #) for ${platform} in a "${tone}" tone about: ${topic}.`,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            variations: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  label: { type: 'string' },
                  caption: { type: 'string' },
                },
                required: ['label', 'caption'],
              },
            },
            hashtags: {
              type: 'array',
              items: { type: 'string' },
            },
          },
          required: ['variations', 'hashtags'],
        },
      },
    });

    const data = safeJsonParse(interaction.output_text, 'No captions returned from AI.');
    res.json(data);
  } catch (err) {
    handleApiError(res, err);
  }
});

app.post('/api/ai/ideas', async (req, res) => {
  try {
    const {
      niche = 'AI & Creator Tech',
      audience = 'Solo Creators (10K–100K)',
      collection = 'Q4 Viral Hooks',
      language = 'English (US)',
      brandVoice = '',
    } = req.body ?? {};

    const ai = getAiClient();
    const systemInstruction = [
      'You are ViralPilot AI, a viral content researcher and format strategist.',
      brandVoice ? `Keep ideas aligned with this creator Brand Voice: ${brandVoice}` : '',
      `Write in ${language}.`,
    ]
      .filter(Boolean)
      .join(' ');

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: systemInstruction,
      input: `Generate 4 high-performing content ideas for the niche "${niche}" targeting "${audience}" suitable for the collection "${collection}". Vary the formats across YouTube Shorts, TikTok, Reels, YouTube, and Facebook. Each idea needs a concise angle badge (e.g. Breakout, High Retention, Evergreen Guide, Contrarian Take), a tone ("success", "primary", "secondary", "warning"), title, short description, and opening hook line.`,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            ideas: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  badge: { type: 'string' },
                  badgeTone: { type: 'string', enum: ['success', 'primary', 'secondary', 'warning'] },
                  platform: { type: 'string' },
                  title: { type: 'string' },
                  description: { type: 'string' },
                  hook: { type: 'string' },
                },
                required: ['badge', 'badgeTone', 'platform', 'title', 'description', 'hook'],
              },
            },
          },
          required: ['ideas'],
        },
      },
    });

    const data = safeJsonParse(interaction.output_text, 'No content ideas returned from AI.');
    res.json(data);
  } catch (err) {
    handleApiError(res, err);
  }
});

app.post('/api/ai/thumbnail-concept', async (req, res) => {
  try {
    const {
      prompt = '',
      aspectRatio = '16:9',
      stylePreset = 'Tech Editorial',
      brandVoice = '',
    } = req.body ?? {};

    if (!String(prompt).trim()) {
      res.status(400).json({ error: 'Please describe your thumbnail scene.' });
      return;
    }

    const ai = getAiClient();
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: [
        'You are ViralPilot AI Thumbnail Art Director. Design punchy, high-CTR thumbnail copy and visual direction.',
        brandVoice ? `Creator Brand Voice: ${brandVoice}` : '',
      ]
        .filter(Boolean)
        .join(' '),
      input: `Design a ${aspectRatio} thumbnail concept in the "${stylePreset}" style for this scene description: ${prompt}. Return a bold 2-5 word headline overlay, a short 1-3 word kicker badge, concise lighting/composition direction, an estimated CTR string (e.g. "11.8%"), a hex accent color matching violet/blue/amber palettes, and choose the best studio backdrop key from ["hero", "mic", "rig"].`,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            headlineText: { type: 'string' },
            subtextBadge: { type: 'string' },
            visualDirection: { type: 'string' },
            estimatedCtr: { type: 'string' },
            paletteAccent: { type: 'string' },
            baseImageKey: { type: 'string', enum: ['hero', 'mic', 'rig'] },
          },
          required: ['headlineText', 'subtextBadge', 'visualDirection', 'estimatedCtr', 'paletteAccent', 'baseImageKey'],
        },
      },
    });

    const data = safeJsonParse(interaction.output_text, 'No thumbnail concept returned from AI.');
    res.json(data);
  } catch (err) {
    handleApiError(res, err);
  }
});

app.post('/api/ai/quick', async (req, res) => {
  try {
    const { topic = '', mode = 'Script', brandVoice = '' } = req.body ?? {};
    if (!String(topic).trim()) {
      res.status(400).json({ error: 'Please enter a topic first.' });
      return;
    }

    const ai = getAiClient();
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: [
        'You are ViralPilot AI Mobile One-Tap Studio. Return punchy, ready-to-post short-form copy.',
        brandVoice ? `Brand Voice: ${brandVoice}` : '',
      ]
        .filter(Boolean)
        .join(' '),
      input: `Generate a single instant ${mode} output for the topic: "${topic}". Keep the main text crisp and under 240 characters, plus a one-sentence filming or posting tip.`,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            label: { type: 'string' },
            text: { type: 'string' },
            tip: { type: 'string' },
          },
          required: ['label', 'text', 'tip'],
        },
      },
    });

    const data = safeJsonParse(interaction.output_text, 'No quick output returned from AI.');
    res.json(data);
  } catch (err) {
    handleApiError(res, err);
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ViralPilot AI server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
