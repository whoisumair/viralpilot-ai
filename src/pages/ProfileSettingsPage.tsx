import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import { PLAN_META } from '../data/assets';
import { StudioShell } from '../components/StudioShell';
import { SafeImage } from '../components/SafeImage';

export function ProfileSettingsPage() {
  const { navigate, user, updateUser, planId, billingCycle, creditHistory, showToast } = useStudio();
  const [name, setName] = useState(user.name);
  const [language, setLanguage] = useState(user.language);
  const [defaultPlatform, setDefaultPlatform] = useState(user.defaultPlatform);
  const [brandVoice, setBrandVoice] = useState(user.brandVoice);
  const [savedBanner, setSavedBanner] = useState(false);

  const handleSave = () => {
    updateUser({
      name: name.trim() || user.name,
      language,
      defaultPlatform,
      brandVoice: brandVoice.trim(),
    });
    setSavedBanner(true);
    showToast('Creator preferences and brand voice updated.');
  };

  const toggle2FA = () => {
    const next = !user.twoFactorEnabled;
    updateUser({ twoFactorEnabled: next });
    showToast(next ? 'Two-factor authentication enabled.' : 'Two-factor authentication disabled.', 'info');
  };

  const meta = PLAN_META[planId];
  const price = billingCycle === 'yearly' ? meta.yearlyPrice : meta.monthlyPrice;

  return (
    <StudioShell
      header={
        <>
          <h1 className="font-headline text-[19px] sm:text-[22px] font-semibold text-on-surface whitespace-nowrap">
            Profile &amp; Settings
          </h1>
          <button
            type="button"
            onClick={handleSave}
            className="px-4 py-2 min-h-9 rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary text-[13px] font-medium transition-colors whitespace-nowrap"
          >
            Save Changes
          </button>
        </>
      }
    >
      <div className="p-4 sm:p-6 max-w-4xl w-full mx-auto flex flex-col gap-6">
        {savedBanner && (
          <div className="p-4 rounded-xl bg-surface-container border border-success/40 flex items-center gap-2.5 text-[13px] text-on-surface">
            <CheckCircle2 className="w-[18px] h-[18px] text-success shrink-0" />
            <span>Creator preferences and brand voice updated. Applied automatically to all AI studios.</span>
          </div>
        )}

        {/* Profile Identity */}
        <section className="p-6 rounded-2xl bg-surface-container border border-outline-variant flex flex-col gap-5">
          <div className="flex items-center gap-4">
            <SafeImage
              src="/assets/aistudio/linkedin-profile-pic-tight-800x800_a84be516.jpg"
              alt={user.name}
              className="w-16 h-16 rounded-full object-cover object-center border border-outline-variant shrink-0"
            />
            <div className="min-w-0">
              <h2 className="font-headline text-[18px] font-semibold text-on-surface truncate">{user.name}</h2>
              <p className="text-[13px] text-on-surface-variant truncate">
                {user.email === 'maya@creatorstudio.io' ? 'Umair Saeed' : user.email} · {meta.name}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-medium text-on-surface">Display name</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[14px]"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-medium text-on-surface">Preferred language</span>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[14px]"
              >
                <option>English (US)</option>
                <option>Spanish</option>
                <option>French</option>
                <option>German</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-medium text-on-surface">Default content platform</span>
              <select
                value={defaultPlatform}
                onChange={(e) => setDefaultPlatform(e.target.value)}
                className="px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[14px]"
              >
                <option>YouTube Shorts</option>
                <option>TikTok</option>
                <option>Instagram Reels</option>
                <option>Facebook Video</option>
              </select>
            </label>
          </div>
        </section>

        {/* Brand Voice */}
        <section className="p-6 rounded-2xl bg-surface-container border border-outline-variant flex flex-col gap-3">
          <div>
            <h2 className="font-headline text-[18px] font-semibold text-on-surface">Brand Voice Settings</h2>
            <p className="text-[13px] text-on-surface-variant">
              Applied automatically across all scripts, captions, ideas, and thumbnail concepts.
            </p>
          </div>
          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-medium text-on-surface">Voice guidelines</span>
            <textarea
              rows={3}
              value={brandVoice}
              onChange={(e) => setBrandVoice(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary text-[14px]"
            />
          </label>
        </section>

        {/* Security & Subscription */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-surface-container border border-outline-variant flex flex-col justify-between gap-4">
            <div>
              <h2 className="font-headline text-[18px] font-semibold text-on-surface mb-1">Account Security</h2>
              <p className="text-[13px] text-on-surface-variant">
                Two-factor authentication is currently{' '}
                <span className={user.twoFactorEnabled ? 'text-success font-medium' : 'text-warning font-medium'}>
                  {user.twoFactorEnabled ? 'enabled' : 'disabled'}
                </span>
                .
              </p>
            </div>
            <button
              type="button"
              onClick={toggle2FA}
              className="self-start px-4 py-2 rounded-xl bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest text-[13px] font-medium transition-colors"
            >
              {user.twoFactorEnabled ? 'Disable 2FA' : 'Enable 2FA'}
            </button>
          </div>

          <div className="p-6 rounded-2xl bg-surface-container border border-outline-variant flex flex-col justify-between gap-4">
            <div>
              <h2 className="font-headline text-[18px] font-semibold text-on-surface mb-1">Subscription</h2>
              <p className="text-[13px] text-on-surface-variant">
                {meta.name} (${price}/mo) · Next invoice Jan 20, 2027.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('pricing')}
              className="self-start px-4 py-2 rounded-xl bg-surface-container-high text-primary border border-outline-variant hover:bg-surface-container-highest text-[13px] font-medium transition-colors"
            >
              Manage Plan
            </button>
          </div>
        </section>

        {/* Credit Usage History */}
        <section className="rounded-2xl bg-surface-container border border-outline-variant overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-outline-variant">
            <h2 className="font-headline text-[18px] font-semibold text-on-surface">Recent Credit Usage</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container-low text-[12px] font-medium text-on-surface-variant">
                  <th className="p-4">Action</th>
                  <th className="p-4">Date</th>
                  <th className="p-4 text-right">Credits</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant text-[13px] text-on-surface">
                {creditHistory.map((item) => (
                  <tr key={item.id}>
                    <td className="p-4">{item.action}</td>
                    <td className="p-4 font-mono text-[12px] text-on-surface-variant">{item.date}</td>
                    <td
                      className={`p-4 text-right font-mono text-[12px] tabular-nums ${
                        item.credits > 0 ? 'text-success' : 'text-on-surface'
                      }`}
                    >
                      {item.credits > 0 ? `+${item.credits.toLocaleString()}` : item.credits}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </StudioShell>
  );
}
