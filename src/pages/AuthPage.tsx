import { useState } from 'react';
import { CheckCircle2, MailCheck, Sparkles, TrendingUp, UserCircle } from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import { ASSETS } from '../data/assets';
import { BrandLogo } from '../components/BrandLogo';
import { SafeImage } from '../components/SafeImage';

type AuthMode = 'login' | 'signup' | 'forgot' | 'verify';

export function AuthPage() {
  const { navigate, user, updateUser, showToast } = useStudio();
  const [mode, setMode] = useState<AuthMode>('login');
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState('••••••••••••');
  const [resetSent, setResetSent] = useState(false);
  const [otp, setOtp] = useState(['4', '8', '2', '9', '1', '7']);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({ email: email.trim() || user.email, isAuthenticated: true });
    showToast(`Welcome back, ${user.name.split(' ')[0]}!`);
    navigate('dashboard');
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({ name: name.trim() || 'Creator', email: email.trim() || user.email, isAuthenticated: true });
    setMode('verify');
    showToast('Verification code sent to your email.', 'info');
  };

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    setResetSent(true);
    showToast('Reset instructions sent.', 'info');
  };

  const handleOtpChange = (index: number, val: string) => {
    const digit = val.replace(/\D/g, '').slice(-1);
    setOtp((prev) => prev.map((d, i) => (i === index ? digit : d)));
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-surface text-on-surface">
      {/* Left Column: Forms */}
      <main className="lg:col-span-6 flex flex-col justify-between p-6 md:p-12 bg-surface">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('landing')}
            className="flex items-center gap-2 whitespace-nowrap"
          >
            <BrandLogo size={28} />
            <span className="font-headline text-[18px] font-semibold text-on-surface">ViralPilot AI</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('landing')}
            className="text-[13px] font-medium text-on-surface-variant hover:text-on-surface"
          >
            Back to site
          </button>
        </div>

        <div className="w-full max-w-md mx-auto my-10 flex flex-col gap-6">
          {/* Switcher Tabs */}
          <div
            role="tablist"
            aria-label="Authentication mode"
            className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-surface-container-low border border-outline-variant"
          >
            {(
              [
                ['login', 'Sign in'],
                ['signup', 'Sign up'],
                ['forgot', 'Reset'],
                ['verify', 'Verify'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                role="tab"
                type="button"
                aria-selected={mode === id}
                onClick={() => {
                  setMode(id);
                  setResetSent(false);
                }}
                className={`px-2 py-1.5 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap ${
                  mode === id
                    ? 'bg-surface-container-high text-on-surface'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {mode === 'login' && (
            <section className="flex flex-col gap-5">
              <div>
                <h1 className="font-headline text-[28px] font-semibold text-on-surface mb-1">Welcome back, creator</h1>
                <p className="text-[14px] text-on-surface-variant">
                  Sign in to access your scripts, thumbnails, and scheduled posts.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  updateUser({ isAuthenticated: true });
                  navigate('dashboard');
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-11 rounded-xl bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest text-[14px] font-medium transition-colors"
              >
                <UserCircle className="w-[18px] h-[18px] text-secondary" />
                <span>Continue with Demo Workspace</span>
              </button>

              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-outline-variant" />
                <span className="text-[12px] text-outline">or with email</span>
                <div className="h-px flex-1 bg-outline-variant" />
              </div>

              <form onSubmit={handleLogin} className="flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-medium text-on-surface">Email address</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 min-h-10 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[14px]"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-medium text-on-surface">Password</span>
                    <button
                      type="button"
                      onClick={() => setMode('forgot')}
                      className="text-[12px] font-medium text-primary hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 min-h-10 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[14px]"
                  />
                </label>

                <button
                  type="submit"
                  className="w-full py-2.5 min-h-11 rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary text-[14px] font-medium transition-colors"
                >
                  Sign In to Studio
                </button>
              </form>
            </section>
          )}

          {mode === 'signup' && (
            <section className="flex flex-col gap-5">
              <div>
                <h1 className="font-headline text-[28px] font-semibold text-on-surface mb-1">
                  Create your studio account
                </h1>
                <p className="text-[14px] text-on-surface-variant">
                  Start with 100 free AI credits. No credit card required.
                </p>
              </div>

              <form onSubmit={handleSignup} className="flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-medium text-on-surface">Creator or studio name</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Maya Lin"
                    required
                    className="w-full px-3.5 py-2.5 min-h-10 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[14px]"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-medium text-on-surface">Email address</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="maya@creatorstudio.io"
                    required
                    className="w-full px-3.5 py-2.5 min-h-10 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[14px]"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-medium text-on-surface">Password</span>
                  <input
                    type="password"
                    placeholder="At least 8 characters"
                    required
                    className="w-full px-3.5 py-2.5 min-h-10 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[14px]"
                  />
                </label>
                <button
                  type="submit"
                  className="w-full py-2.5 min-h-11 rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary text-[14px] font-medium transition-colors"
                >
                  Create Free Account
                </button>
              </form>
            </section>
          )}

          {mode === 'forgot' && (
            <section className="flex flex-col gap-5">
              <div>
                <h1 className="font-headline text-[28px] font-semibold text-on-surface mb-1">Reset your password</h1>
                <p className="text-[14px] text-on-surface-variant">
                  Enter your account email and we will send a secure reset link.
                </p>
              </div>
              <form onSubmit={handleReset} className="flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-medium text-on-surface">Email address</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 min-h-10 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[14px]"
                  />
                </label>
                <button
                  type="submit"
                  className="w-full py-2.5 min-h-11 rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary text-[14px] font-medium transition-colors"
                >
                  Send Reset Link
                </button>
              </form>
              {resetSent && (
                <div className="p-3.5 rounded-xl bg-surface-container border border-success/40 flex items-start gap-2.5">
                  <CheckCircle2 className="w-[18px] h-[18px] text-success shrink-0 mt-0.5" />
                  <p className="text-[13px] text-on-surface">Reset instructions sent to {email}.</p>
                </div>
              )}
            </section>
          )}

          {mode === 'verify' && (
            <section className="flex flex-col gap-5">
              <div className="w-12 h-12 rounded-xl bg-primary-container/20 border border-primary/40 flex items-center justify-center text-primary">
                <MailCheck className="w-6 h-6" />
              </div>
              <div>
                <h1 className="font-headline text-[28px] font-semibold text-on-surface mb-1">Verify your email</h1>
                <p className="text-[14px] text-on-surface-variant">
                  We sent a 6-digit verification code to{' '}
                  <span className="text-on-surface font-medium">{email}</span>.
                </p>
              </div>
              <div className="grid grid-cols-6 gap-2">
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    aria-label={`Digit ${idx + 1}`}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    className="text-center h-12 rounded-xl bg-surface-container-lowest border border-outline-variant focus:border-primary font-mono text-[18px] text-on-surface"
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  updateUser({ isAuthenticated: true });
                  navigate('dashboard');
                }}
                className="w-full py-2.5 min-h-11 rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary text-[14px] font-medium transition-colors"
              >
                Verify &amp; Launch Studio
              </button>
            </section>
          )}
        </div>

        <p className="text-[12px] text-outline">Local workspace mode · Saved securely in your browser.</p>
      </main>

      {/* Right Column: Live Studio Preview */}
      <aside className="lg:col-span-6 bg-surface-container-low border-t lg:border-t-0 lg:border-l border-outline-variant p-6 md:p-12 flex flex-col justify-center">
        <div className="max-w-lg mx-auto w-full flex flex-col gap-6">
          <p className="inline-flex items-center gap-2 text-[13px] font-medium text-primary">
            <Sparkles className="w-4 h-4" />
            <span>Live AI Studio Output</span>
          </p>

          <h2 className="font-headline text-[30px] leading-[1.18] font-semibold text-on-surface text-balance">
            &ldquo;Create Smarter. Grow Faster. Go Viral.&rdquo;
          </h2>

          <div className="rounded-2xl bg-surface-container border border-outline-variant p-5 flex flex-col gap-4 shadow-xl">
            <div className="flex items-center justify-between text-[12px]">
              <div className="flex items-center gap-2 text-on-surface-variant">
                <span className="font-medium text-primary">YouTube Shorts</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">52s</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">96% Hook Score</span>
              </div>
              <TrendingUp className="w-4 h-4 text-secondary" />
            </div>

            <SafeImage
              src={ASSETS.thumbnailAlt1}
              alt="Studio microphone and camera setup preview"
              className="w-full h-44 object-cover rounded-xl border border-outline-variant"
            />

            <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant">
              <p className="text-[11px] font-medium text-primary mb-1.5">AI hook preview</p>
              <p className="text-[14px] leading-relaxed text-on-surface">
                &ldquo;Stop guessing what the algorithm wants—here are the 3 retention triggers that took this channel from 4K to 420K subscribers.&rdquo;
              </p>
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[12px] text-secondary">
              <span>#CreatorWorkflow</span>
              <span>#YouTubeGrowth</span>
              <span>#AITools</span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
