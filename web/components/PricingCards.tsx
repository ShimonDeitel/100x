import Link from 'next/link'

const plans = [
  {
    name: 'Starter',
    price: '$19',
    period: '/mo',
    description: 'Get started shipping real apps.',
    model: 'Claude Haiku',
    features: [
      '3 apps / month',
      'Claude Haiku model',
      'Icon + screenshots generated',
      'Download .ipa',
      'Email support',
    ],
    notIncluded: [
      'App Store submission',
      'Marketing kit',
      'Competitor intel',
    ],
    cta: 'Start with Starter',
    href: '/builder',
    featured: false,
  },
  {
    name: 'Builder',
    price: '$49',
    period: '/mo',
    description: 'For indie devs who ship fast.',
    model: 'Claude Sonnet',
    features: [
      '10 apps / month',
      'Claude Sonnet model',
      'Full App Store submission',
      'Icon + screenshots + ASO copy',
      'Competitor spy tool',
      'Priority support',
    ],
    notIncluded: [
      'Marketing kit',
    ],
    cta: 'Start with Builder',
    href: '/builder',
    featured: true,
  },
  {
    name: 'Studio',
    price: '$149',
    period: '/mo',
    description: 'Full autopilot. Ship and market everything.',
    model: 'Claude Opus',
    features: [
      '30 apps / month',
      'Claude Opus model',
      'Full App Store submission',
      'Marketing kit (social + HeyGen ads)',
      'Auto social posting',
      'Competitor intel',
      'Priority support',
    ],
    notIncluded: [],
    cta: 'Start with Studio',
    href: '/builder',
    featured: false,
  },
  {
    name: 'Credits',
    price: '$8',
    period: '/app',
    description: 'Pay per app. No subscription.',
    model: 'Smart routing',
    features: [
      'Pay per app',
      'Smart model routing',
      'Icon + screenshots',
      'Download .ipa',
      'No commitment',
    ],
    notIncluded: [
      'App Store submission',
      'Marketing kit',
    ],
    cta: 'Buy credits',
    href: '/builder',
    featured: false,
  },
]

export default function PricingCards({ compact = false }: { compact?: boolean }) {
  return (
    <section id="pricing" className={compact ? 'py-4 px-6' : 'py-8 px-6'}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="rounded-2xl p-6 flex flex-col relative"
              style={plan.featured
                ? { background: 'rgba(0,122,255,0.06)', border: '1.5px solid #007AFF' }
                : { background: '#0A0A0A', border: '1px solid rgba(255,255,255,0.08)' }
              }
            >
              {plan.featured && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-semibold px-3 py-1 rounded-full"
                  style={{ background: '#007AFF', color: '#fff' }}
                >
                  Most popular
                </div>
              )}

              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-white font-bold text-lg">{plan.name}</h3>
                  <span
                    className="text-xs font-medium px-2 py-0.5 rounded-full"
                    style={{ background: 'rgba(0,122,255,0.12)', color: '#007AFF' }}
                  >
                    {plan.model}
                  </span>
                </div>
                <div className="flex items-baseline gap-0.5 mb-2">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-sm ml-1" style={{ color: '#8E8E93' }}>{plan.period}</span>
                </div>
                <p className="text-sm" style={{ color: '#8E8E93' }}>{plan.description}</p>
              </div>

              <ul className="space-y-2.5 mb-6 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 mt-0.5" style={{ color: '#007AFF' }}>
                      <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.2" />
                      <path d="M5 8l2 2 4-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="text-white">{f}</span>
                  </li>
                ))}
                {plan.notIncluded.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 mt-0.5" style={{ color: 'rgba(255,255,255,0.2)' }}>
                      <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.2" />
                      <path d="M5.5 10.5l5-5M10.5 10.5l-5-5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                    </svg>
                    <span style={{ color: 'rgba(255,255,255,0.3)' }}>{f}</span>
                  </li>
                ))}
              </ul>

              {/* Revenue share note */}
              <p className="text-xs mb-4" style={{ color: 'rgba(255,255,255,0.3)' }}>
                Revenue share: 15% of IAP
              </p>

              <Link
                href={plan.href}
                className="w-full text-center py-3 rounded-full text-sm font-semibold transition-all block"
                style={plan.featured
                  ? { background: '#007AFF', color: '#fff' }
                  : { border: '1px solid rgba(255,255,255,0.2)', color: '#fff' }
                }
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
