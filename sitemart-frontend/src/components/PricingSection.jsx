import { useState } from 'react'
import { Link } from 'react-router-dom'

const CHECK = (
  <svg className="w-4 h-4 shrink-0" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="7.5" fill="#dcfce7" stroke="#bbf7d0"/>
    <path d="M5 8.5l2 2 4-4" stroke="#16a34a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)
const CHECK_DARK = (
  <svg className="w-4 h-4 shrink-0" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="7.5" fill="rgba(22,163,74,0.25)" stroke="rgba(22,163,74,0.5)"/>
    <path d="M5 8.5l2 2 4-4" stroke="#4ade80" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)
const CROSS = (
  <svg className="w-4 h-4 shrink-0" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="7.5" fill="#f4f4f5" stroke="#e4e4e7"/>
    <path d="M5.5 10.5l5-5M10.5 10.5l-5-5" stroke="#a1a1aa" strokeWidth="1.6" strokeLinecap="round"/>
  </svg>
)

const PLANS = [
  {
    id: 'free',
    icon: '◇',
    iconColor: '#16a34a',
    iconBg: '#f0fdf4',
    name: 'Free',
    tagline: 'Browse and discover templates',
    monthlyPrice: 0,
    yearlyPrice: 0,
    cta: 'Get started free',
    ctaVariant: 'outline',
    featured: false,
    features: [
      { label: 'Browse all approved templates', included: true },
      { label: 'Live demo previews', included: true },
      { label: 'Contact sellers via inquiry', included: true },
      { label: 'Purchase up to 3 templates', included: true },
      { label: 'List your own templates', included: false },
      { label: 'Priority search placement', included: false },
      { label: 'Analytics dashboard', included: false },
      { label: 'Dedicated seller badge', included: false },
    ],
  },
  {
    id: 'pro',
    icon: '☆',
    iconColor: '#4ade80',
    iconBg: 'rgba(74,222,128,0.15)',
    name: 'Pro Seller',
    tagline: 'Everything you need to sell at scale',
    monthlyPrice: 12,
    yearlyPrice: 99,
    yearlySaving: 'Save 31%',
    cta: 'Start 7-day free trial',
    ctaVariant: 'solid',
    featured: true,
    badge: 'Most Popular',
    features: [
      { label: 'Everything in Free', included: true },
      { label: 'List unlimited templates', included: true },
      { label: 'Priority search placement', included: true },
      { label: 'Seller analytics dashboard', included: true },
      { label: 'Verified seller badge', included: true },
      { label: 'Featured listing (1/month)', included: true },
      { label: 'Team collaboration', included: false },
      { label: 'White-label download pages', included: false },
    ],
  },
  {
    id: 'business',
    icon: '⬡',
    iconColor: '#d97706',
    iconBg: '#fffbeb',
    name: 'Business',
    tagline: 'For studios and power sellers',
    monthlyPrice: 29,
    yearlyPrice: 249,
    yearlySaving: 'Save 28%',
    cta: 'Start 7-day free trial',
    ctaVariant: 'outline',
    featured: false,
    features: [
      { label: 'Everything in Pro Seller', included: true },
      { label: 'Unlimited featured listings', included: true },
      { label: 'Team collaboration (5 seats)', included: true },
      { label: 'White-label download pages', included: true },
      { label: 'Advanced revenue analytics', included: true },
      { label: 'Early access to new features', included: true },
      { label: 'Dedicated account manager', included: true },
      { label: 'Custom storefront page', included: true },
    ],
  },
]

export default function PricingSection() {
  const [yearly, setYearly] = useState(true)

  return (
    <section id="pricing" className="relative overflow-hidden border-t border-border">
      {/* Background */}
      <div className="absolute inset-0 bg-[#fafaf8]" />
      {/* Subtle grid */}
      <div className="absolute inset-0 pointer-events-none opacity-30"
        style={{ backgroundImage: 'linear-gradient(#d1d5db 1px, transparent 1px), linear-gradient(90deg, #d1d5db 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      {/* Green glow bottom-left */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at bottom left, rgba(22,163,74,0.06) 0%, transparent 60%)' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28">

        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-accent-light border border-accent-mid rounded-full px-3 py-1 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="font-mono text-accent text-xs font-medium">Simple pricing</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl text-ink leading-tight mb-4">
            One platform,<br />
            <span className="italic text-accent">every seller's scale.</span>
          </h2>
          <p className="text-muted font-body text-base leading-relaxed">
            Start free and grow. No hidden fees, no surprises — just a fair cut of what you earn.
          </p>

          {/* Billing toggle */}
          <div className="inline-flex items-center gap-1 bg-white border border-border rounded-full p-1 mt-7 shadow-sm">
            <button
              onClick={() => setYearly(false)}
              className={`px-4 py-1.5 rounded-full text-sm font-body font-medium transition-all duration-200 ${
                !yearly ? 'bg-ink text-white shadow-sm' : 'text-muted hover:text-ink-2'
              }`}
            >Monthly</button>
            <button
              onClick={() => setYearly(true)}
              className={`px-4 py-1.5 rounded-full text-sm font-body font-medium transition-all duration-200 flex items-center gap-2 ${
                yearly ? 'bg-ink text-white shadow-sm' : 'text-muted hover:text-ink-2'
              }`}
            >
              Yearly
              <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full transition-all ${
                yearly ? 'bg-green-500 text-white' : 'bg-green-100 text-green-700'
              }`}>-31%</span>
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {PLANS.map((plan, i) => (
            <PricingCard key={plan.id} plan={plan} yearly={yearly} index={i} />
          ))}
        </div>

        {/* Bottom note */}
        <p className="text-center text-xs text-muted font-body mt-10">
          All plans include a 7-day free trial · No credit card required · Cancel any time
        </p>
      </div>
    </section>
  )
}

function PricingCard({ plan, yearly, index }) {
  const price = yearly ? plan.yearlyPrice : plan.monthlyPrice
  const isFeatured = plan.featured

  const delays = ['0.05s', '0.12s', '0.19s']

  if (isFeatured) {
    return (
      <div
        className="relative rounded-2xl overflow-hidden flex flex-col"
        style={{
          background: 'linear-gradient(145deg, #0f1f14 0%, #0a1a10 50%, #111827 100%)',
          boxShadow: '0 24px 60px rgba(22,163,74,0.18), 0 4px 20px rgba(0,0,0,0.2)',
          animation: 'fadeUp 0.5s ease forwards',
          animationDelay: delays[index],
          opacity: 0,
        }}
      >
        {/* Mesh gradient decoration */}
        <div className="absolute top-0 right-0 w-48 h-48 pointer-events-none"
          style={{ background: 'radial-gradient(circle at top right, rgba(22,163,74,0.25), transparent 70%)' }} />
        <div className="absolute bottom-0 left-0 w-40 h-40 pointer-events-none"
          style={{ background: 'radial-gradient(circle at bottom left, rgba(16,185,129,0.12), transparent 70%)' }} />

        <div className="relative p-7 flex flex-col flex-1">
          {/* Badge */}
          <div className="absolute -top-0 right-6">
            <span className="inline-block bg-accent text-white text-[10px] font-mono font-bold px-3 py-1 rounded-b-lg tracking-wide">
              {plan.badge}
            </span>
          </div>

          {/* Icon */}
          <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-5 text-lg"
            style={{ background: plan.iconBg }}>
            <span style={{ color: plan.iconColor }}>{plan.icon}</span>
          </div>

          <h3 className="font-display text-2xl text-white mb-1">{plan.name}</h3>
          <p className="text-sm font-body mb-7" style={{ color: 'rgba(255,255,255,0.45)' }}>{plan.tagline}</p>

          {/* Price */}
          <div className="mb-2">
            {price === 0 ? (
              <span className="font-display text-5xl text-white">Free</span>
            ) : (
              <div className="flex items-end gap-1">
                <span className="font-display text-5xl text-white">₹{price}</span>
                <span className="text-sm font-body mb-2" style={{ color: 'rgba(255,255,255,0.4)' }}>
                  /{yearly ? 'yr' : 'mo'}
                </span>
                {yearly && plan.yearlySaving && (
                  <span className="mb-2 ml-1 text-xs font-mono text-green-400 bg-green-400/10 border border-green-400/20 px-1.5 py-0.5 rounded-md">
                    {plan.yearlySaving}
                  </span>
                )}
              </div>
            )}
          </div>
          {yearly && price > 0 && (
            <p className="text-xs font-mono mb-7" style={{ color: 'rgba(255,255,255,0.3)' }}>
              ₹{(plan.monthlyPrice).toFixed(0)}/mo billed annually
            </p>
          )}
          {(!yearly || price === 0) && <div className="mb-7" />}

          {/* CTA */}
          <Link to="/register"
            className="w-full text-center py-3 rounded-xl text-sm font-body font-semibold transition-all duration-150 mb-8 block"
            style={{ background: 'linear-gradient(135deg, #16a34a, #15803d)', color: 'white', boxShadow: '0 4px 20px rgba(22,163,74,0.35)' }}
          >
            {plan.cta}
          </Link>

          {/* Divider */}
          <div className="border-t mb-6" style={{ borderColor: 'rgba(255,255,255,0.08)' }} />

          {/* Features */}
          <ul className="space-y-3 flex-1">
            {plan.features.map((f) => (
              <li key={f.label} className="flex items-center gap-3">
                {f.included ? CHECK_DARK : (
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="7.5" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)"/>
                    <path d="M5.5 10.5l5-5M10.5 10.5l-5-5" stroke="rgba(255,255,255,0.2)" strokeWidth="1.6" strokeLinecap="round"/>
                  </svg>
                )}
                <span className="text-sm font-body" style={{ color: f.included ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.25)' }}>
                  {f.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    )
  }

  // Light card
  return (
    <div
      className="bg-white border border-border rounded-2xl p-7 flex flex-col"
      style={{
        boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
        animation: 'fadeUp 0.5s ease forwards',
        animationDelay: delays[index],
        opacity: 0,
      }}
    >
      {/* Icon */}
      <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-5 text-lg"
        style={{ background: plan.iconBg }}>
        <span style={{ color: plan.iconColor }}>{plan.icon}</span>
      </div>

      <h3 className="font-display text-2xl text-ink mb-1">{plan.name}</h3>
      <p className="text-sm text-muted font-body mb-7">{plan.tagline}</p>

      {/* Price */}
      <div className="mb-2">
        {price === 0 ? (
          <div className="flex items-end gap-1">
            <span className="font-display text-5xl text-ink">₹0</span>
            <span className="text-sm text-muted font-body mb-2">/Yearly</span>
          </div>
        ) : (
          <div className="flex items-end gap-1">
            <span className="font-display text-5xl text-ink">₹{price}</span>
            <span className="text-sm text-muted font-body mb-2">/{yearly ? 'yr' : 'mo'}</span>
            {yearly && plan.yearlySaving && (
              <span className="mb-2 ml-1 text-xs font-mono text-amber-700 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded-md">
                {plan.yearlySaving}
              </span>
            )}
          </div>
        )}
      </div>
      {yearly && price > 0 && (
        <p className="text-xs font-mono text-muted mb-7">
          ₹{(plan.monthlyPrice).toFixed(0)}/mo billed annually
        </p>
      )}
      {(!yearly || price === 0) && <div className="mb-7" />}

      {/* CTA */}
      <Link to="/register"
        className="w-full text-center py-2.5 rounded-xl text-sm font-body font-medium border border-border text-ink-2 hover:border-border-strong hover:text-ink hover:bg-surface-2 transition-all duration-150 mb-8 block shadow-sm"
      >
        {plan.cta}
      </Link>

      {/* Divider */}
      <div className="border-t border-border mb-6" />

      {/* Features */}
      <ul className="space-y-3 flex-1">
        {plan.features.map((f) => (
          <li key={f.label} className="flex items-center gap-3">
            {f.included ? CHECK : CROSS}
            <span className={`text-sm font-body ${f.included ? 'text-ink-2' : 'text-faint'}`}>
              {f.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
