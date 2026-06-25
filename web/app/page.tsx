import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import FeatureGrid from '@/components/FeatureGrid'
import PricingCards from '@/components/PricingCards'
import Footer from '@/components/Footer'
import Link from 'next/link'

const comparisonRows = [
  { feature: 'AI Model', tenx: 'GPT-4', hundredx: 'Claude Opus + Sonnet', win: true },
  { feature: 'Code quality', tenx: 'Good', hundredx: 'Production-ready', win: true },
  { feature: 'App Store submission', tenx: 'Manual', hundredx: 'Fully automated', win: true },
  { feature: 'Marketing kit', tenx: 'No', hundredx: 'Yes', win: true },
  { feature: 'Competitor spy', tenx: 'Basic', hundredx: 'Advanced (revenue, paywalls, ads)', win: true },
  { feature: 'Build speed', tenx: 'Minutes', hundredx: 'Under 3 minutes', win: true },
  { feature: 'iPad/Mac companion', tenx: 'No', hundredx: 'Yes', win: true },
  { feature: 'Price', tenx: '$20–$200/mo', hundredx: '$19–$149/mo', win: true },
]

const testimonials = [
  {
    quote: "I shipped 3 apps in one weekend. All three are live on the App Store. That would've taken me months before.",
    name: 'Marcus Chen',
    title: 'Indie developer, San Francisco',
    apps: '12 apps shipped',
  },
  {
    quote: "The code quality blew me away. This isn't GPT-generated slop — it's actual production SwiftUI that I'd be proud to write myself.",
    name: 'Sarah Okonkwo',
    title: 'iOS developer, London',
    apps: '7 apps shipped',
  },
  {
    quote: "I had zero experience with Xcode. 100x handled everything — even the App Store screenshots and review submission. I just described my idea.",
    name: 'Diego Ramirez',
    title: 'Entrepreneur, Mexico City',
    apps: '5 apps shipped',
  },
]

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />

      {/* Comparison section */}
      <section className="py-28 px-6" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: '#007AFF' }}>Why 100x beats 10x</p>
            <h2 className="text-5xl font-bold text-white mb-5" style={{ letterSpacing: '-0.03em' }}>
              A better builder.
            </h2>
            <p className="text-xl" style={{ color: '#8E8E93' }}>Better AI. More automation. Lower price.</p>
          </div>

          <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="grid grid-cols-3 px-6 py-4" style={{ background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              <div className="text-sm font-medium" style={{ color: '#8E8E93' }}>Feature</div>
              <div className="text-sm font-medium text-center" style={{ color: '#8E8E93' }}>10x</div>
              <div className="text-sm font-semibold text-center" style={{ color: '#007AFF' }}>100x</div>
            </div>
            {comparisonRows.map((row, i) => (
              <div
                key={row.feature}
                className="grid grid-cols-3 px-6 py-4"
                style={{
                  borderBottom: i < comparisonRows.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                  background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)',
                }}
              >
                <div className="text-sm text-white">{row.feature}</div>
                <div className="text-sm text-center" style={{ color: '#8E8E93' }}>{row.tenx}</div>
                <div className="text-sm text-center flex items-center justify-center gap-2 font-medium" style={{ color: '#fff' }}>
                  {row.win && (
                    <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: '#007AFF' }} />
                  )}
                  {row.hundredx}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-28 px-6" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: '#007AFF' }}>How it works</p>
            <h2 className="text-5xl font-bold text-white" style={{ letterSpacing: '-0.03em' }}>Three steps to live.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                n: '1',
                title: 'Describe',
                desc: 'Tell 100x what you want to build. Be as vague or specific as you want. Our AI asks the right clarifying questions.',
              },
              {
                n: '2',
                title: 'Build',
                desc: 'Our AI writes native SwiftUI, compiles on real Mac hardware, generates your icon and screenshots — in under 3 minutes.',
              },
              {
                n: '3',
                title: 'Ship',
                desc: 'One click submits to the App Store. We monitor review and notify you when you\'re live. Marketing goes out automatically.',
              },
            ].map((step) => (
              <div key={step.n} className="relative p-8 rounded-2xl" style={{ background: '#0A0A0A', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div
                  className="text-7xl font-bold mb-6 leading-none select-none"
                  style={{ color: 'rgba(0,122,255,0.12)', fontVariantNumeric: 'tabular-nums' }}
                >
                  {step.n}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                <p className="leading-relaxed" style={{ color: '#8E8E93' }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeatureGrid />

      {/* Pricing */}
      <section className="py-28 px-6" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: '#007AFF' }}>Pricing</p>
            <h2 className="text-5xl font-bold text-white mb-5" style={{ letterSpacing: '-0.03em' }}>Simple pricing.</h2>
            <p className="text-xl" style={{ color: '#8E8E93' }}>No free tier — API costs money. But you&apos;ll make it back fast.</p>
          </div>
          <PricingCards compact />
          <p className="text-center text-sm mt-8" style={{ color: 'rgba(255,255,255,0.3)' }}>
            All plans include a 15% revenue share on in-app purchases generated by apps built on 100x.{' '}
            <Link href="/terms" className="underline" style={{ color: 'rgba(255,255,255,0.4)' }}>See Terms.</Link>
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-28 px-6" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: '#007AFF' }}>Social proof</p>
            <h2 className="text-5xl font-bold text-white" style={{ letterSpacing: '-0.03em' }}>Trusted by indie developers.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-2xl p-7 flex flex-col gap-5" style={{ background: '#0A0A0A', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#007AFF">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <p className="text-white leading-relaxed flex-1">&ldquo;{t.quote}&rdquo;</p>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs" style={{ color: '#8E8E93' }}>{t.title}</p>
                  <p className="text-xs mt-1 font-medium" style={{ color: '#007AFF' }}>{t.apps}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-28 px-6 text-center" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="max-w-2xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6" style={{ letterSpacing: '-0.04em' }}>
            Ship your first app<br />this weekend.
          </h2>
          <p className="text-xl mb-10" style={{ color: '#8E8E93' }}>
            Join indie developers who are building and shipping faster than ever before.
          </p>
          <Link
            href="/builder"
            className="inline-block px-10 py-4 text-white font-semibold rounded-full text-lg transition-all"
            style={{ background: '#007AFF' }}
          >
            Start building — $19/mo
          </Link>
          <p className="text-sm mt-4" style={{ color: '#8E8E93' }}>No Apple Developer knowledge needed.</p>
        </div>
      </section>

      <Footer />
    </main>
  )
}
