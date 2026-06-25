const features = [
  {
    title: 'Claude Opus brain',
    description: 'The most powerful coding AI writes your app. Not a watered-down model.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    title: 'Real compilation',
    description: 'Actual Xcode builds on Mac hardware. You get a working .ipa, not a prototype.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" /><polyline points="8 21 12 17 16 21" />
      </svg>
    ),
  },
  {
    title: 'Auto App Store',
    description: 'Icon, screenshots, listing, pricing, submission. Fully automated.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
      </svg>
    ),
  },
  {
    title: 'Competitor intel',
    description: 'See revenue estimates, paywalls, and ad performance for any app.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
  },
  {
    title: 'Marketing engine',
    description: 'HeyGen video ads, social posts, ASO copy. Ship and market in one click.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" />
      </svg>
    ),
  },
  {
    title: 'Smart routing',
    description: 'Simple tasks use fast free models. Complex reasoning uses Claude Opus. You pay less.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    title: 'Apple Developer bridge',
    description: 'Connect your developer account once. We handle certs, profiles, and submission.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    title: 'Build monitor',
    description: 'Real-time build logs, review status updates, crash reports after launch.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 20V10" /><path d="M12 20V4" /><path d="M6 20v-6" />
      </svg>
    ),
  },
]

export default function FeatureGrid() {
  return (
    <section id="features" className="py-28 px-6" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: '#007AFF' }}>Everything you need</p>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-5" style={{ letterSpacing: '-0.03em' }}>
            Built to ship.
          </h2>
          <p className="text-xl max-w-xl mx-auto leading-relaxed" style={{ color: '#8E8E93' }}>
            From idea to App Store in one workflow. No Xcode knowledge required.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl p-6 card-hover cursor-default"
              style={{ background: '#0A0A0A', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <div className="mb-5 w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(0,122,255,0.1)', color: '#007AFF' }}>
                {feature.icon}
              </div>
              <h3 className="text-white font-semibold text-base mb-2">{feature.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#8E8E93' }}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
