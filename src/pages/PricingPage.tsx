import { PlanId } from '../types';
import { useStudio } from '../context/StudioContext';
import { PLAN_META } from '../data/assets';
import { StudioShell } from '../components/StudioShell';

export function PricingPage() {
  const { planId, creditsLimit, creditsRemaining, billingCycle, setBillingCycle, changePlan } = useStudio();

  const used = Math.max(0, creditsLimit - creditsRemaining);
  const pct = creditsLimit > 0 ? Math.min(100, Math.round((creditsRemaining / creditsLimit) * 100)) : 0;

  return (
    <StudioShell
      header={
        <>
          <h1 className="font-headline text-[19px] sm:text-[22px] font-semibold text-on-surface whitespace-nowrap">
            Pricing &amp; Subscription
          </h1>
          <div className="inline-flex items-center gap-0.5 p-1 rounded-xl bg-surface-container-low border border-outline-variant shrink-0">
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              className={`px-3 py-1 rounded-lg text-[12px] font-medium transition-colors whitespace-nowrap ${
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
              className={`px-3 py-1 rounded-lg text-[12px] font-medium transition-colors whitespace-nowrap ${
                billingCycle === 'yearly'
                  ? 'bg-primary-container text-on-primary-container'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Yearly (Save 20%)
            </button>
          </div>
        </>
      }
    >
      <div className="p-4 sm:p-6 max-w-6xl w-full mx-auto flex flex-col gap-8">
        {/* Credits & Usage Summary */}
        <section className="p-6 rounded-2xl bg-surface-container border border-outline-variant flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-3">
              <h2 className="font-headline text-[18px] font-semibold text-on-surface">
                {PLAN_META[planId].name} Plan
              </h2>
              <span className="text-[12px] font-medium text-success">Active</span>
            </div>
            <p className="text-[14px] text-on-surface-variant tabular-nums">
              Renews Jan 20, 2027 · {used.toLocaleString()} of {creditsLimit.toLocaleString()} monthly credits used
            </p>
          </div>
          <div className="w-full md:w-72 flex flex-col gap-2">
            <div className="flex justify-between font-mono text-[12px] text-on-surface tabular-nums">
              <span>{creditsRemaining.toLocaleString()} remaining</span>
              <span>{pct}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
              <div className="h-full rounded-full bg-primary transition-all duration-300" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </section>

        {/* Tier Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {(['free', 'pro', 'agency'] as PlanId[]).map((id) => {
            const meta = PLAN_META[id];
            const isCurrent = planId === id;
            const price = billingCycle === 'yearly' ? meta.yearlyPrice : meta.monthlyPrice;
            const features =
              id === 'free'
                ? ['100 credits / month', '1 platform connection', '5 saved projects']
                : id === 'pro'
                  ? ['2,500 credits / month', 'AI Thumbnail Studio (HD)', 'Content Calendar & Brand Voice']
                  : ['10,000 credits / month', '10 team seats & Brand Voices', 'Priority rendering & batch tools'];

            return (
              <article
                key={id}
                className={`flex flex-col justify-between gap-6 p-6 rounded-2xl bg-surface-container ${
                  isCurrent ? 'border-2 border-primary' : 'border border-outline-variant'
                }`}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-headline text-[18px] font-semibold text-on-surface">{meta.name}</h2>
                    {isCurrent && <span className="text-[12px] font-medium text-primary">Current plan</span>}
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="font-headline text-[40px] font-bold text-on-surface tabular-nums">${price}</span>
                    <span className="text-[13px] text-on-surface-variant">/month</span>
                  </div>
                  <p className="text-[14px] text-on-surface-variant">{meta.summary}</p>
                  <ul className="flex flex-col gap-2 pt-4 border-t border-outline-variant text-[14px] text-on-surface-variant">
                    {features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  disabled={isCurrent}
                  onClick={() => changePlan(id)}
                  className={`w-full py-2.5 min-h-11 rounded-xl text-[14px] font-medium transition-colors ${
                    isCurrent
                      ? 'bg-surface-container-highest text-on-surface-variant opacity-70 cursor-default'
                      : id === 'agency' || id === 'pro'
                        ? 'bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary'
                        : 'bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest'
                  }`}
                >
                  {isCurrent
                    ? 'Active Plan'
                    : id === 'free'
                      ? 'Downgrade to Free'
                      : `Switch to ${meta.name}`}
                </button>
              </article>
            );
          })}
        </section>

        {/* Comparison Table */}
        <section className="rounded-2xl bg-surface-container border border-outline-variant overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-outline-variant">
            <h2 className="font-headline text-[18px] font-semibold text-on-surface">Plan Comparison</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container-low text-[13px] font-medium text-on-surface-variant">
                  <th className="p-4">Feature</th>
                  <th className="p-4">Free</th>
                  <th className="p-4 text-primary">Creator Pro</th>
                  <th className="p-4">Agency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant text-[14px] text-on-surface">
                <tr>
                  <td className="p-4">Monthly AI Credits</td>
                  <td className="p-4 font-mono text-[13px] tabular-nums">100</td>
                  <td className="p-4 font-mono text-[13px] tabular-nums text-primary">2,500</td>
                  <td className="p-4 font-mono text-[13px] tabular-nums">10,000</td>
                </tr>
                <tr>
                  <td className="p-4">AI Thumbnail Studio</td>
                  <td className="p-4 text-outline">Standard</td>
                  <td className="p-4">HD + Presets</td>
                  <td className="p-4">HD + Batch</td>
                </tr>
                <tr>
                  <td className="p-4">Custom Brand Voices</td>
                  <td className="p-4 text-outline">—</td>
                  <td className="p-4">2 Voices</td>
                  <td className="p-4">Unlimited</td>
                </tr>
                <tr>
                  <td className="p-4">Team Collaborators</td>
                  <td className="p-4 font-mono text-[13px] tabular-nums">1</td>
                  <td className="p-4 font-mono text-[13px] tabular-nums">1</td>
                  <td className="p-4 font-mono text-[13px] tabular-nums">10 seats</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </StudioShell>
  );
}
