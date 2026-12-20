import { useState } from 'react';
import {
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  Film,
  Hash,
  Image as ImageIcon,
  Lightbulb,
  PlayCircle,
  Sliders,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import { ASSETS, PLAN_META } from '../data/assets';
import { BrandLogo } from '../components/BrandLogo';
import { SafeImage } from '../components/SafeImage';

export function LandingPage() {
  const { navigate, billingCycle, setBillingCycle, creditsRemaining } = useStudio();
  const [openFaq, setOpenFaq] = useState<number>(0);

  const features = [
    {
      icon: Film,
      accent: 'text-primary bg-primary-container/20 border-primary/30',
      title: 'AI Viral Script Generator',
      desc: 'Generate timestamped hooks, visual scene cues, and high-converting CTAs tailored to YouTube, TikTok, Reels, or Facebook.',
      route: 'script' as const,
    },
    {
      icon: ImageIcon,
      accent: 'text-secondary bg-secondary-container/20 border-secondary/30',
      title: 'AI Thumbnail Studio',
      desc: 'Create crisp 16:9, 9:16, and 1:1 cover concepts with curated creator presets, live text overlays, and one-click PNG export.',
      route: 'thumbnail' as const,
    },
    {
      icon: Hash,
      accent: 'text-primary bg-primary-container/20 border-primary/30',
      title: 'Caption & Hashtag Engine',
      desc: 'Produce multiple tone-matched caption variations and niche-ranked hashtag clusters engineered for organic reach.',
      route: 'captions' as const,
    },
    {
      icon: Lightbulb,
      accent: 'text-secondary bg-secondary-container/20 border-secondary/30',
      title: 'Trending Ideas Discovery',
      desc: 'Uncover breakout topics in your niche with pre-tested hook angles and save winning concepts straight to collections.',
      route: 'ideas' as const,
    },
    {
      icon: CalendarDays,
      accent: 'text-primary bg-primary-container/20 border-primary/30',
      title: 'Visual Content Calendar',
      desc: 'Drag and drop scripts, thumbnails, and posts across weekly or monthly schedules with color-coded platform lanes.',
      route: 'calendar' as const,
    },
    {
      icon: Sliders,
      accent: 'text-secondary bg-secondary-container/20 border-secondary/30',
      title: 'Custom Brand Voice',
      desc: 'Train ViralPilot AI on your pacing, vocabulary, and signature sign-offs so every generated asset sounds unmistakably like you.',
      route: 'profile' as const,
    },
  ];

  const testimonials = [
    {
      quote:
        '"Our Shorts retention jumped from 52% to 79% in three weeks. The hook variations alone save me two hours every morning."',
      name: 'Maya Lin',
      role: '420K on YouTube Shorts',
      avatar: ASSETS.avatarMaya,
    },
    {
      quote:
        '"Finally an AI studio that doesn\'t sound robotic. Brand Voice locks in our agency\'s exact cadence across 14 client channels."',
      name: 'Devon Brooks',
      role: 'Founder, Frameline Media',
      avatar: ASSETS.avatarDevon,
    },
    {
      quote:
        '"Thumbnail Studio and the Content Calendar replaced three separate tools for me. I plan my entire month on Sunday night."',
      name: 'Elena Rostova',
      role: '890K on TikTok & Reels',
      avatar: ASSETS.avatarElena,
    },
  ];

  const faqs = [
    {
      q: 'How do ViralPilot AI credits work?',
      a: 'Scripts use 5 credits, caption batches use 3 credits, idea discovery refreshes use 3 credits, and AI thumbnail art direction uses 15 credits. Unused monthly credits roll over for 30 days on Pro and Agency plans.',
    },
    {
      q: 'Can I train ViralPilot AI on my own speaking style?',
      a: 'Yes. In Profile & Settings, describe your Brand Voice guidelines—ViralPilot automatically applies your pacing, vocabulary, and CTA style to every generated script, caption, and idea.',
    },
    {
      q: 'Which social platforms are supported?',
      a: 'Every generator and calendar workflow is tuned for YouTube Shorts & Long-form, TikTok, Instagram Reels, and Facebook Video.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* Sticky Glassmorphic Header */}
      <header className="sticky top-0 z-40 border-b border-outline-variant bg-surface/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => navigate('landing')}
            className="flex items-center gap-2 shrink-0 whitespace-nowrap"
          >
            <BrandLogo size={28} />
            <span className="font-headline text-[18px] font-semibold tracking-tight text-on-surface">
              ViralPilot AI
            </span>
          </button>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-6 text-[14px] font-medium text-on-surface-variant">
            <a href="#features" className="hover:text-on-surface transition-colors whitespace-nowrap shrink-0">
              AI Tools
            </a>
            <a href="#how-it-works" className="hover:text-on-surface transition-colors whitespace-nowrap shrink-0">
              Workflow
            </a>
            <a href="#testimonials" className="hover:text-on-surface transition-colors whitespace-nowrap shrink-0">
              Creators
            </a>
            <a href="#pricing" className="hover:text-on-surface transition-colors whitespace-nowrap shrink-0">
              Pricing
            </a>
            <a href="#faq" className="hover:text-on-surface transition-colors whitespace-nowrap shrink-0">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => navigate('auth')}
              className="hidden sm:inline-flex px-4 py-2 rounded-lg text-[14px] font-medium text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors whitespace-nowrap shrink-0"
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => navigate('dashboard')}
              className="inline-flex items-center justify-center px-5 py-2 min-h-10 rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary text-[14px] font-medium transition-colors whitespace-nowrap shrink-0"
            >
              Start Creating Free
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-outline-variant bg-gradient-to-b from-surface-container-low via-surface to-surface">
          <div className="max-w-6xl mx-auto px-6 py-12 lg:py-16">
            <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
              <p className="inline-flex items-center gap-2 text-[13px] font-medium text-primary">
                <Sparkles className="w-4 h-4" />
                <span>Create Smarter. Grow Faster. Go Viral.</span>
              </p>

              <h1 className="font-headline text-[36px] sm:text-[48px] md:text-[56px] leading-[1.08] tracking-[-0.025em] font-bold text-on-surface text-balance">
                Your AI-powered shortcut to viral content.
              </h1>

              <p className="text-[16px] sm:text-[18px] leading-relaxed text-on-surface-variant max-w-2xl text-pretty">
                Write retention-engineered scripts, generate click-worthy thumbnails, craft platform-native captions, and schedule every Reel, Short, and TikTok from one unified creator studio.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('dashboard')}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 min-h-12 rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary text-[15px] font-medium transition-colors whitespace-nowrap"
                >
                  <Zap className="w-[18px] h-[18px]" />
                  <span>Start Creating Free</span>
                </button>
                <a
                  href="#features"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 min-h-12 rounded-xl bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest text-[15px] font-medium transition-colors whitespace-nowrap"
                >
                  <span>Explore AI Tools</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2 text-[13px] text-on-surface-variant">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-success" />
                  No credit card required
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <PlayCircle className="w-4 h-4 text-secondary" />
                  YouTube, TikTok, Reels &amp; Facebook
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-primary" />
                  Trusted by 48,000+ creators
                </span>
              </div>
            </div>

            {/* Interactive Product Dashboard Preview */}
            <div className="mt-12 rounded-2xl border border-outline-variant bg-surface-container-low p-2 shadow-2xl">
              <div className="rounded-xl border border-outline-variant bg-surface-container-lowest overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-outline-variant bg-surface-container-low">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-outline-variant" />
                    <span className="w-2.5 h-2.5 rounded-full bg-outline-variant" />
                    <span className="w-2.5 h-2.5 rounded-full bg-outline-variant" />
                    <span className="ml-2 font-mono text-[12px] text-outline truncate">
                      studio.viralpilot.ai/workspace
                    </span>
                  </div>
                  <span className="font-mono text-[12px] font-medium text-primary tabular-nums whitespace-nowrap">
                    {creditsRemaining.toLocaleString()} credits
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <aside className="hidden lg:flex lg:col-span-3 flex-col gap-1.5 p-4 border-r border-outline-variant bg-surface-container-low">
                    <button
                      type="button"
                      onClick={() => navigate('script')}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-primary-container text-on-primary-container text-[13px] font-medium text-left"
                    >
                      <Film className="w-4 h-4" />
                      <span>Viral Script Studio</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('captions')}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container text-[13px] font-medium text-left"
                    >
                      <Hash className="w-4 h-4" />
                      <span>Caption &amp; Hashtags</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('ideas')}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container text-[13px] font-medium text-left"
                    >
                      <Lightbulb className="w-4 h-4" />
                      <span>Content Ideas</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('thumbnail')}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container text-[13px] font-medium text-left"
                    >
                      <ImageIcon className="w-4 h-4" />
                      <span>Thumbnail Studio</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('calendar')}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container text-[13px] font-medium text-left"
                    >
                      <CalendarDays className="w-4 h-4" />
                      <span>Content Calendar</span>
                    </button>
                  </aside>

                  <div className="lg:col-span-9 p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                    <div className="md:col-span-7 flex flex-col gap-4 p-4 rounded-xl bg-surface-container border border-outline-variant">
                      <div className="flex items-center justify-between gap-2 text-[12px]">
                        <span className="font-medium text-secondary">Generated TikTok Script · 45s</span>
                        <span className="font-mono font-medium text-success tabular-nums">94 Viral Score</span>
                      </div>
                      <div className="p-4 rounded-lg bg-surface-container-low border border-outline-variant">
                        <p className="text-[11px] font-medium text-primary mb-1.5">0:00 – 0:03 · Pattern interrupt hook</p>
                        <p className="text-[14px] leading-relaxed text-on-surface">
                          &ldquo;Most creators spend 4 hours editing a 45-second Short—here is the 3-step AI pipeline that cut my production time by 80%.&rdquo;
                        </p>
                      </div>
                      <div className="p-4 rounded-lg bg-surface-container-low border border-outline-variant">
                        <p className="text-[11px] font-medium text-secondary mb-1.5">0:04 – 0:28 · Retention beats</p>
                        <p className="text-[13px] leading-relaxed text-on-surface-variant">
                          B-roll: Screen capture of hook scoring → Cut to tight desk shot → Overlay retention graph rising to 78%.
                        </p>
                      </div>
                    </div>

                    <div className="md:col-span-5 flex flex-col justify-between gap-4 p-4 rounded-xl bg-surface-container border border-outline-variant">
                      <div>
                        <p className="text-[12px] font-medium text-on-surface-variant mb-2.5">AI Thumbnail Preview</p>
                        <SafeImage
                          src={ASSETS.thumbnailHero}
                          alt="AI generated creator studio thumbnail preview"
                          className="w-full h-36 object-cover rounded-lg border border-outline-variant"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3 pt-3 border-t border-outline-variant">
                        <div>
                          <p className="text-[12px] text-on-surface-variant">Est. CTR</p>
                          <p className="font-mono text-[16px] font-medium text-on-surface tabular-nums">11.4%</p>
                        </div>
                        <div>
                          <p className="text-[12px] text-on-surface-variant">Hook Score</p>
                          <p className="font-mono text-[16px] font-medium text-primary tabular-nums">9.4 / 10</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Highlights */}
        <section id="features" className="py-16 border-b border-outline-variant">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-2xl mb-10">
              <h2 className="font-headline text-[30px] sm:text-[40px] leading-[1.12] tracking-[-0.02em] font-bold text-on-surface mb-3 text-balance">
                Everything you need to go from raw idea to published hit.
              </h2>
              <p className="text-[16px] text-on-surface-variant">
                Six specialized AI studios calibrated for short-form retention, search discovery, and multi-platform publishing.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {features.map((feat) => {
                const Icon = feat.icon;
                return (
                  <button
                    key={feat.title}
                    type="button"
                    onClick={() => navigate(feat.route)}
                    className="text-left flex flex-col gap-4 p-6 rounded-2xl bg-surface-container border border-outline-variant hover:border-primary/60 hover:bg-surface-container-high transition-colors"
                  >
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${feat.accent}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-headline text-[18px] font-semibold text-on-surface">{feat.title}</h3>
                    <p className="text-[14px] leading-relaxed text-on-surface-variant">{feat.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-16 border-b border-outline-variant bg-surface-container-low">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-2xl mb-10">
              <h2 className="font-headline text-[30px] sm:text-[40px] leading-[1.12] tracking-[-0.02em] font-bold text-on-surface mb-3 text-balance">
                From blank page to scheduled post in under 4 minutes.
              </h2>
              <p className="text-[16px] text-on-surface-variant">
                A repeatable three-step workflow built for solo creators and high-output media teams.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              <div className="flex flex-col gap-3 p-6 rounded-2xl bg-surface-container border border-outline-variant">
                <span className="font-mono text-[13px] font-medium text-primary">01. Pick a topic &amp; platform</span>
                <p className="text-[14px] leading-relaxed text-on-surface-variant">
                  Choose YouTube Shorts, TikTok, Reels, or Facebook, set your target duration and tone, and drop in a keyword or trending idea.
                </p>
              </div>
              <div className="flex flex-col gap-3 p-6 rounded-2xl bg-surface-container border border-outline-variant">
                <span className="font-mono text-[13px] font-medium text-secondary">02. Refine script, captions &amp; cover</span>
                <p className="text-[14px] leading-relaxed text-on-surface-variant">
                  Edit your AI-generated hook and scene beats inline, pair them with smart hashtags, and render a scroll-stopping thumbnail.
                </p>
              </div>
              <div className="flex flex-col gap-3 p-6 rounded-2xl bg-surface-container border border-outline-variant">
                <span className="font-mono text-[13px] font-medium text-primary">03. Schedule &amp; track momentum</span>
                <p className="text-[14px] leading-relaxed text-on-surface-variant">
                  Drag your finished package onto the Content Calendar, keep your posting cadence consistent, and monitor weekly retention gains.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="py-16 border-b border-outline-variant">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-2xl mb-10">
              <h2 className="font-headline text-[30px] sm:text-[40px] leading-[1.12] tracking-[-0.02em] font-bold text-on-surface">
                Loved by creators shipping daily.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {testimonials.map((t) => (
                <article
                  key={t.name}
                  className="flex flex-col justify-between gap-6 p-6 rounded-2xl bg-surface-container border border-outline-variant"
                >
                  <p className="text-[15px] leading-relaxed text-on-surface">{t.quote}</p>
                  <div className="flex items-center gap-3 pt-4 border-t border-outline-variant">
                    <SafeImage src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover shrink-0" />
                    <div>
                      <p className="text-[14px] font-medium text-on-surface">{t.name}</p>
                      <p className="text-[12px] text-on-surface-variant">{t.role}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-16 border-b border-outline-variant bg-surface-container-low">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <h2 className="font-headline text-[30px] sm:text-[40px] leading-[1.12] tracking-[-0.02em] font-bold text-on-surface mb-2 text-balance">
                  Simple pricing that scales with your reach.
                </h2>
                <p className="text-[16px] text-on-surface-variant">
                  Start free with 100 monthly credits. Upgrade anytime as your channel grows.
                </p>
              </div>
              <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-surface-container border border-outline-variant self-start">
                <button
                  type="button"
                  onClick={() => setBillingCycle('monthly')}
                  className={`px-4 py-1.5 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap ${
                    billingCycle === 'monthly'
                      ? 'bg-primary-container text-on-primary-container'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setBillingCycle('yearly')}
                  className={`px-4 py-1.5 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap ${
                    billingCycle === 'yearly'
                      ? 'bg-primary-container text-on-primary-container'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Yearly (Save 20%)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {(['free', 'pro', 'agency'] as const).map((id) => {
                const meta = PLAN_META[id];
                const price = billingCycle === 'yearly' ? meta.yearlyPrice : meta.monthlyPrice;
                const isPopular = id === 'pro';
                const perks =
                  id === 'free'
                    ? ['100 AI credits / month', 'Script & Caption Generators', '5 saved projects']
                    : id === 'pro'
                      ? [
                          '2,500 AI credits / month',
                          'AI Thumbnail Studio (HD export)',
                          'Content Calendar & Brand Voice',
                          'Unlimited saved projects',
                        ]
                      : [
                          '10,000 AI credits / month',
                          'Up to 10 team seats & Brand Voices',
                          'Priority rendering & batch tools',
                        ];

                return (
                  <div
                    key={id}
                    className={`flex flex-col justify-between gap-6 p-6 rounded-2xl bg-surface-container ${
                      isPopular ? 'border-2 border-primary' : 'border border-outline-variant'
                    }`}
                  >
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-headline text-[18px] font-semibold text-on-surface">{meta.name}</h3>
                        {isPopular && (
                          <span className="text-[12px] font-medium text-primary">Most popular</span>
                        )}
                      </div>
                      <div className="flex items-baseline gap-1">
                        <span className="font-headline text-[40px] font-bold text-on-surface tabular-nums">
                          ${price}
                        </span>
                        <span className="text-[13px] text-on-surface-variant">/month</span>
                      </div>
                      <p className="text-[14px] text-on-surface-variant">{meta.summary}</p>
                      <ul className="flex flex-col gap-2.5 pt-4 border-t border-outline-variant text-[14px] text-on-surface-variant">
                        {perks.map((perk) => (
                          <li key={perk} className="flex items-center gap-2">
                            <Check className={`w-4 h-4 shrink-0 ${isPopular ? 'text-primary' : 'text-success'}`} />
                            <span>{perk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate(id === 'free' ? 'auth' : 'pricing')}
                      className={`w-full py-2.5 min-h-11 rounded-xl text-[14px] font-medium transition-colors ${
                        isPopular
                          ? 'bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary'
                          : 'bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest'
                      }`}
                    >
                      {id === 'free' ? 'Start Free' : id === 'pro' ? 'Start 7-Day Pro Trial' : 'Upgrade to Agency'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-16 border-b border-outline-variant">
          <div className="max-w-3xl mx-auto px-6">
            <h2 className="font-headline text-[30px] sm:text-[40px] leading-[1.12] tracking-[-0.02em] font-bold text-on-surface mb-8 text-center">
              Frequently asked questions
            </h2>

            <div className="flex flex-col gap-3">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="rounded-2xl bg-surface-container border border-outline-variant overflow-hidden">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full p-5 flex items-center justify-between gap-4 text-left font-headline text-[16px] font-semibold text-on-surface hover:bg-surface-container-high transition-colors"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-on-surface-variant shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-[14px] leading-relaxed text-on-surface-variant">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-lowest py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <BrandLogo size={24} />
            <span className="font-headline text-[16px] font-semibold text-on-surface">ViralPilot AI</span>
            <span className="text-[12px] text-outline ml-2">© 2026 ViralPilot AI Inc.</span>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-[13px] text-on-surface-variant">
            <a href="#features" className="hover:text-on-surface">AI Tools</a>
            <a href="#pricing" className="hover:text-on-surface">Pricing</a>
            <button type="button" onClick={() => navigate('auth')} className="hover:text-on-surface">
              Sign in
            </button>
            <button type="button" onClick={() => navigate('mobile')} className="hover:text-on-surface">
              Mobile Studio
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
