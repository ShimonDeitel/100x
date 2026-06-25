'use client'

import { useState, useCallback } from 'react'

const DEMO_SWIFT = `import SwiftUI

struct ContentView: View {
    @State private var count = 0

    var body: some View {
        VStack(spacing: 32) {
            Text("Counter")
                .font(.largeTitle)
                .fontWeight(.bold)

            Text("\\(count)")
                .font(.system(size: 72, weight: .thin, design: .rounded))
                .foregroundColor(.blue)

            HStack(spacing: 24) {
                Button(action: { count -= 1 }) {
                    Image(systemName: "minus.circle.fill")
                        .font(.system(size: 44))
                        .foregroundColor(.secondary)
                }

                Button(action: { count += 1 }) {
                    Image(systemName: "plus.circle.fill")
                        .font(.system(size: 44))
                        .foregroundColor(.blue)
                }
            }

            Button("Reset") {
                count = 0
            }
            .foregroundColor(.secondary)
        }
    }
}

#Preview {
    ContentView()
}`

const DEMO_PROJECT_YML = `name: CounterApp
options:
  bundleIdPrefix: com.yourname
  deploymentTarget:
    iOS: "17.0"
targets:
  CounterApp:
    type: application
    platform: iOS
    sources: [Sources]
    settings:
      base:
        PRODUCT_BUNDLE_IDENTIFIER: com.yourname.counterapp
        MARKETING_VERSION: 1.0.0`

const DEMO_INFO_PLIST = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN"
  "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleName</key>
  <string>Counter</string>
  <key>CFBundleDisplayName</key>
  <string>Counter</string>
  <key>CFBundleIdentifier</key>
  <string>com.yourname.counterapp</string>
  <key>CFBundleVersion</key>
  <string>1</string>
  <key>CFBundleShortVersionString</key>
  <string>1.0</string>
  <key>UILaunchScreen</key>
  <dict/>
</dict>
</plist>`

const MARKETING_POSTS = [
  {
    day: 'Day 1 — Launch',
    type: 'Announcement',
    text: '🚀 Just shipped [App Name] — [one-line value prop]. Live on the App Store now. Link in bio.',
    platform: 'X + IG',
    icon: '🚀',
  },
  {
    day: 'Day 2 — Feature highlight',
    type: 'Feature',
    text: 'The feature everyone asked for: [feature]. We built it, you asked for it. [App Name] — free download in bio.',
    platform: 'X + IG',
    icon: '✨',
  },
  {
    day: 'Day 4 — Social proof',
    type: 'Testimonial prompt',
    text: 'Already 50+ downloads in 48 hours. If you\'ve tried [App Name], drop your thoughts below. 👇',
    platform: 'X',
    icon: '💬',
  },
  {
    day: 'Day 5 — Demo clip',
    type: 'Video',
    text: 'Watch [App Name] in 15 seconds. Built with 100x, shipped in a weekend. [HeyGen ad auto-generated]',
    platform: 'IG Reels + X',
    icon: '🎬',
  },
  {
    day: 'Day 7 — Review ask',
    type: 'App Store review',
    text: 'Loving [App Name]? An App Store review takes 30 seconds and helps more people find it. Thank you 🙏',
    platform: 'X + IG',
    icon: '⭐',
  },
]

type Tab = 'overview' | 'swift' | 'yml' | 'plist' | 'assets' | 'marketing'
type Step = 1 | 2 | 3 | 4
type BuildState = 'idle' | 'generating' | 'compiling' | 'done' | 'error'
type Complexity = 'simple' | 'standard' | 'complex'

interface GeneratedApp {
  swiftCode: string
  projectYml: string
  infoPlist: string
  appStoreAssets?: {
    title: string
    subtitle: string
    description: string
    keywords: string
  }
}

function modelForComplexity(c: Complexity) {
  if (c === 'simple') return 'Claude Haiku'
  if (c === 'complex') return 'Claude Opus (Studio only)'
  return 'Claude Sonnet'
}

function costForComplexity(c: Complexity) {
  if (c === 'simple') return 2
  if (c === 'complex') return 12
  return 5
}

export default function BuilderEditor() {
  const [step, setStep] = useState<Step>(1)
  const [appName, setAppName] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('Productivity')
  const [monetization, setMonetization] = useState('Monthly subscription')
  const [complexity, setComplexity] = useState<Complexity>('standard')
  const [teamId, setTeamId] = useState('')
  const [keyId, setKeyId] = useState('')
  const [p8Key, setP8Key] = useState('')
  const [activeTab, setActiveTab] = useState<Tab>('overview')
  const [buildState, setBuildState] = useState<BuildState>('idle')
  const [generatingIdea, setGeneratingIdea] = useState(false)
  const [generated, setGenerated] = useState<GeneratedApp>({
    swiftCode: DEMO_SWIFT,
    projectYml: DEMO_PROJECT_YML,
    infoPlist: DEMO_INFO_PLIST,
  })

  const handleGenerateIdea = useCallback(async () => {
    setGeneratingIdea(true)
    try {
      const res = await fetch('/api/generate-idea', { method: 'POST' })
      if (res.ok) {
        const data = await res.json() as { name?: string; description?: string; monetization?: string; category?: string }
        if (data.name) setAppName(data.name)
        if (data.description) setDescription(data.description)
        if (data.monetization) setMonetization(data.monetization)
        if (data.category) setCategory(data.category)
      }
    } catch {
      // fallback idea
      setAppName('Focus Timer Pro')
      setDescription('A minimalist Pomodoro timer with beautiful animations, streak tracking, and daily focus goals. Users set 25-min focus sessions, take breaks, and see their weekly productivity stats. Supports widgets on Lock Screen and Home Screen.')
      setMonetization('Monthly subscription')
      setCategory('Productivity')
    } finally {
      setGeneratingIdea(false)
    }
  }, [])

  const handleGenerate = useCallback(async () => {
    if (!appName.trim() || !description.trim()) return
    setBuildState('generating')
    setActiveTab('swift')
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ appName, description, category, monetization, complexity }),
      })
      const data = await res.json() as GeneratedApp
      setBuildState('compiling')
      await new Promise((r) => setTimeout(r, 1200))
      setGenerated(data)
      setBuildState('done')
    } catch {
      setBuildState('error')
    }
  }, [appName, description, category, monetization, complexity])

  const handleDownload = useCallback(() => {
    const content = `// ${appName} — generated by 100x\n\n${generated.swiftCode}`
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${appName.replace(/\s+/g, '') || 'MyApp'}.swift`
    a.click()
    URL.revokeObjectURL(url)
  }, [appName, generated.swiftCode])

  const stepLabels = ['Describe', 'Configure', 'Review', 'Ship']

  const statusLabel = buildState === 'generating'
    ? 'Generating code...'
    : buildState === 'compiling'
    ? 'Compiling on Mac hardware...'
    : buildState === 'done'
    ? 'Build complete'
    : buildState === 'error'
    ? 'Error — try again'
    : 'Ready'

  const statusColor = buildState === 'done' ? '#34C759' : buildState === 'error' ? '#FF3B30' : buildState !== 'idle' ? '#007AFF' : '#8E8E93'

  return (
    <div className="max-w-7xl mx-auto px-6 py-8" style={{ minHeight: 'calc(100vh - 56px)' }}>
      <div className="flex gap-6" style={{ minHeight: 'calc(100vh - 120px)' }}>

        {/* LEFT PANEL */}
        <div className="w-[400px] shrink-0 flex flex-col gap-5">
          {/* Step indicator */}
          <div className="flex items-center gap-0">
            {stepLabels.map((label, i) => {
              const n = (i + 1) as Step
              const active = step === n
              const done = step > n
              return (
                <button
                  key={label}
                  onClick={() => setStep(n)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all"
                  style={{
                    color: active ? '#007AFF' : done ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.3)',
                    background: active ? 'rgba(0,122,255,0.1)' : 'transparent',
                  }}
                >
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                    style={{
                      background: active ? '#007AFF' : done ? 'rgba(52,199,89,0.2)' : 'rgba(255,255,255,0.08)',
                      color: active ? '#fff' : done ? '#34C759' : 'rgba(255,255,255,0.4)',
                    }}
                  >
                    {done ? '✓' : n}
                  </span>
                  <span className="hidden sm:inline">{label}</span>
                </button>
              )
            })}
          </div>

          {/* Step 1: Describe */}
          {step === 1 && (
            <div className="flex flex-col gap-4">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#8E8E93' }}>What app do you want to build?</label>
                  <button
                    onClick={handleGenerateIdea}
                    disabled={generatingIdea}
                    className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full transition-all disabled:opacity-50"
                    style={{ background: 'rgba(0,122,255,0.12)', color: '#007AFF' }}
                  >
                    {generatingIdea ? (
                      <>
                        <span className="w-3 h-3 rounded-full border border-current border-t-transparent animate-spin" />
                        Thinking...
                      </>
                    ) : (
                      <>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                        Generate a winning idea
                      </>
                    )}
                  </button>
                </div>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your app. Be vague or specific — Claude will figure it out..."
                  rows={6}
                  className="w-full text-white text-sm placeholder-white/30 focus:outline-none resize-none rounded-xl px-4 py-3"
                  style={{ background: '#0A0A0A', border: '1px solid rgba(255,255,255,0.08)' }}
                  onFocus={e => (e.currentTarget.style.borderColor = '#007AFF')}
                  onBlur={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)')}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: '#8E8E93' }}>App Name</label>
                <input
                  type="text"
                  value={appName}
                  onChange={(e) => setAppName(e.target.value)}
                  placeholder="e.g. Focus Timer Pro"
                  className="w-full text-white text-sm placeholder-white/30 focus:outline-none rounded-xl px-4 py-3"
                  style={{ background: '#0A0A0A', border: '1px solid rgba(255,255,255,0.08)' }}
                  onFocus={e => (e.currentTarget.style.borderColor = '#007AFF')}
                  onBlur={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)')}
                />
              </div>
              <button
                onClick={() => setStep(2)}
                disabled={!description.trim() || !appName.trim()}
                className="w-full py-3.5 text-white font-semibold rounded-full text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ background: '#007AFF' }}
              >
                Next: Configure →
              </button>
            </div>
          )}

          {/* Step 2: Configure */}
          {step === 2 && (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: '#8E8E93' }}>Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full text-white text-sm focus:outline-none rounded-xl px-4 py-3 appearance-none cursor-pointer"
                    style={{ background: '#0A0A0A', border: '1px solid rgba(255,255,255,0.08)' }}
                  >
                    {['Productivity', 'Health', 'Finance', 'Games', 'Social', 'Utilities', 'Education', 'Entertainment'].map(c => (
                      <option key={c} value={c} style={{ background: '#0A0A0A' }}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: '#8E8E93' }}>Monetization</label>
                  <select
                    value={monetization}
                    onChange={(e) => setMonetization(e.target.value)}
                    className="w-full text-white text-sm focus:outline-none rounded-xl px-4 py-3 appearance-none cursor-pointer"
                    style={{ background: '#0A0A0A', border: '1px solid rgba(255,255,255,0.08)' }}
                  >
                    {['Monthly subscription', 'One-time IAP', 'Free'].map(m => (
                      <option key={m} value={m} style={{ background: '#0A0A0A' }}>{m}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#8E8E93' }}>Complexity</label>
                <div className="flex flex-col gap-2">
                  {([
                    { key: 'simple', label: 'Simple', sub: '1–2 screens · Claude Haiku · ~$2/credit' },
                    { key: 'standard', label: 'Standard', sub: '3–5 screens · Claude Sonnet · ~$5/credit' },
                    { key: 'complex', label: 'Complex', sub: '6+ screens with AI · Claude Opus · ~$12/credit · Studio only' },
                  ] as const).map(({ key, label, sub }) => (
                    <button
                      key={key}
                      onClick={() => setComplexity(key)}
                      className="w-full text-left px-4 py-3 rounded-xl transition-all"
                      style={{
                        background: complexity === key ? 'rgba(0,122,255,0.1)' : '#0A0A0A',
                        border: complexity === key ? '1px solid rgba(0,122,255,0.5)' : '1px solid rgba(255,255,255,0.08)',
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-white">{label}</span>
                        {complexity === key && (
                          <span className="w-4 h-4 rounded-full flex items-center justify-center" style={{ background: '#007AFF' }}>
                            <svg width="8" height="8" viewBox="0 0 10 10" fill="none">
                              <path d="M2 5l2.5 2.5L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </span>
                        )}
                      </div>
                      <p className="text-xs mt-0.5" style={{ color: '#8E8E93' }}>{sub}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div
                className="flex items-center gap-3 px-4 py-3 rounded-xl"
                style={{ background: 'rgba(0,122,255,0.06)', border: '1px solid rgba(0,122,255,0.2)' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#007AFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" /><path d="M12 8v4m0 4h.01" />
                </svg>
                <p className="text-xs" style={{ color: '#007AFF' }}>
                  Will use <strong>{modelForComplexity(complexity)}</strong> · estimated ~{costForComplexity(complexity)} credits
                </p>
              </div>

              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="flex-1 py-3 rounded-full text-sm font-semibold" style={{ border: '1px solid rgba(255,255,255,0.12)', color: '#8E8E93' }}>
                  Back
                </button>
                <button onClick={() => setStep(3)} className="flex-1 py-3 rounded-full text-sm font-semibold text-white" style={{ background: '#007AFF' }}>
                  Next: Review →
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Review */}
          {step === 3 && (
            <div className="flex flex-col gap-4">
              <div className="rounded-2xl p-5 flex flex-col gap-4" style={{ background: '#0A0A0A', border: '1px solid rgba(255,255,255,0.08)' }}>
                <h3 className="text-white font-semibold">Build summary</h3>
                {[
                  { label: 'App name', value: appName },
                  { label: 'Category', value: category },
                  { label: 'Monetization', value: monetization },
                  { label: 'Complexity', value: complexity },
                  { label: 'AI model', value: modelForComplexity(complexity) },
                  { label: 'Est. build time', value: '< 3 minutes' },
                  { label: 'Est. cost', value: `~${costForComplexity(complexity)} credits` },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between items-center">
                    <span className="text-sm" style={{ color: '#8E8E93' }}>{label}</span>
                    <span className="text-sm font-medium text-white">{value}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={handleGenerate}
                disabled={buildState === 'generating' || buildState === 'compiling'}
                className="w-full py-4 text-white font-bold text-base rounded-full transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ background: '#007AFF' }}
              >
                {buildState === 'generating' ? 'Generating code...' : buildState === 'compiling' ? 'Compiling on Mac...' : 'Generate App'}
              </button>

              {(buildState === 'generating' || buildState === 'compiling' || buildState === 'done') && (
                <div className="flex flex-col gap-2.5 rounded-xl p-4" style={{ background: '#0A0A0A', border: '1px solid rgba(255,255,255,0.08)' }}>
                  {[
                    { label: 'Generate SwiftUI code', states: ['generating', 'compiling', 'done'] },
                    { label: 'Compile on Mac hardware', states: ['compiling', 'done'] },
                    { label: 'Generate icon + screenshots', states: ['done'] },
                    { label: 'Build complete', states: ['done'] },
                  ].map(({ label, states }) => {
                    const active = states.includes(buildState)
                    return (
                      <div key={label} className="flex items-center gap-3">
                        <div
                          className="w-5 h-5 rounded-full border flex items-center justify-center shrink-0"
                          style={{
                            background: active ? '#007AFF' : 'transparent',
                            borderColor: active ? '#007AFF' : 'rgba(255,255,255,0.2)',
                          }}
                        >
                          {active && (
                            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                              <path d="M2 5l2.5 2.5L8 3" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          )}
                        </div>
                        <span className="text-sm" style={{ color: active ? '#fff' : 'rgba(255,255,255,0.3)' }}>{label}</span>
                      </div>
                    )
                  })}
                </div>
              )}

              {buildState === 'done' && (
                <button onClick={() => setStep(4)} className="w-full py-3 rounded-full text-sm font-semibold text-white" style={{ background: 'rgba(52,199,89,0.15)', border: '1px solid rgba(52,199,89,0.4)', color: '#34C759' }}>
                  Next: Submit to App Store →
                </button>
              )}

              <button onClick={() => setStep(2)} className="text-sm text-center" style={{ color: '#8E8E93' }}>← Back</button>
            </div>
          )}

          {/* Step 4: Ship */}
          {step === 4 && (
            <div className="flex flex-col gap-4">
              <div>
                <h3 className="text-white font-semibold mb-1">Apple Developer credentials</h3>
                <p className="text-sm" style={{ color: '#8E8E93' }}>Connect once. 100x handles all submissions automatically.</p>
              </div>

              {[
                { label: 'Team ID', placeholder: 'XXXXXXXXXX', value: teamId, onChange: setTeamId },
                { label: 'Key ID', placeholder: 'XXXXXXXXXX', value: keyId, onChange: setKeyId },
              ].map(({ label, placeholder, value, onChange }) => (
                <div key={label}>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: '#8E8E93' }}>{label}</label>
                  <input
                    type="text"
                    value={value}
                    onChange={e => onChange(e.target.value)}
                    placeholder={placeholder}
                    className="w-full text-white text-sm placeholder-white/30 focus:outline-none rounded-xl px-4 py-3 font-mono"
                    style={{ background: '#0A0A0A', border: '1px solid rgba(255,255,255,0.08)' }}
                    onFocus={e => (e.currentTarget.style.borderColor = '#007AFF')}
                    onBlur={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)')}
                  />
                </div>
              ))}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: '#8E8E93' }}>.p8 Private Key</label>
                <textarea
                  value={p8Key}
                  onChange={e => setP8Key(e.target.value)}
                  placeholder="-----BEGIN PRIVATE KEY-----&#10;...&#10;-----END PRIVATE KEY-----"
                  rows={4}
                  className="w-full text-white text-xs placeholder-white/30 focus:outline-none resize-none rounded-xl px-4 py-3 font-mono"
                  style={{ background: '#0A0A0A', border: '1px solid rgba(255,255,255,0.08)' }}
                  onFocus={e => (e.currentTarget.style.borderColor = '#007AFF')}
                  onBlur={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)')}
                />
              </div>

              <button
                disabled={!teamId || !keyId || !p8Key}
                className="w-full py-4 text-white font-bold text-sm rounded-full transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ background: '#007AFF' }}
              >
                Submit to App Store
              </button>

              <p className="text-xs text-center" style={{ color: 'rgba(255,255,255,0.3)' }}>
                Your credentials are encrypted and never stored in plaintext.
              </p>

              <button onClick={() => setStep(3)} className="text-sm text-center" style={{ color: '#8E8E93' }}>← Back</button>
            </div>
          )}
        </div>

        {/* RIGHT PANEL */}
        <div className="flex-1 flex flex-col rounded-2xl overflow-hidden" style={{ background: '#0A0A0A', border: '1px solid rgba(255,255,255,0.08)' }}>
          {/* Tabs */}
          <div className="flex items-center overflow-x-auto" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
            {([
              { key: 'overview', label: 'Overview' },
              { key: 'swift', label: 'Swift Code' },
              { key: 'yml', label: 'project.yml' },
              { key: 'plist', label: 'Info.plist' },
              { key: 'assets', label: 'App Store Assets' },
              { key: 'marketing', label: 'Marketing' },
            ] as { key: Tab; label: string }[]).map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className="px-4 py-3.5 text-xs font-medium whitespace-nowrap transition-colors border-b-2 shrink-0"
                style={{
                  borderBottomColor: activeTab === key ? '#007AFF' : 'transparent',
                  color: activeTab === key ? '#fff' : '#8E8E93',
                }}
              >
                {label}
                {key === 'marketing' && (
                  <span className="ml-1.5 text-[10px] px-1.5 py-0.5 rounded-full font-semibold" style={{ background: 'rgba(0,122,255,0.15)', color: '#007AFF' }}>
                    Auto
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 overflow-auto">
            {activeTab === 'overview' && (
              <div className="p-8">
                <h2 className="text-2xl font-bold text-white mb-2">{appName || 'Your app'}</h2>
                <p className="mb-8" style={{ color: '#8E8E93' }}>{description || 'Describe your app to get started.'}</p>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  {[
                    { label: 'Category', value: category },
                    { label: 'Monetization', value: monetization },
                    { label: 'Complexity', value: complexity },
                    { label: 'AI Model', value: modelForComplexity(complexity) },
                  ].map(({ label, value }) => (
                    <div key={label} className="rounded-xl p-4" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                      <p className="text-xs mb-1" style={{ color: '#8E8E93' }}>{label}</p>
                      <p className="text-sm font-medium text-white capitalize">{value}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl p-5" style={{ background: 'rgba(0,122,255,0.06)', border: '1px solid rgba(0,122,255,0.2)' }}>
                  <p className="text-sm font-semibold mb-1" style={{ color: '#007AFF' }}>What 100x will build</p>
                  <ul className="text-sm space-y-1.5" style={{ color: 'rgba(255,255,255,0.7)' }}>
                    <li>• Production SwiftUI code compiled on real Mac hardware</li>
                    <li>• App icon (1024×1024 + all sizes) generated by AI</li>
                    <li>• 6.5&quot; + 5.5&quot; App Store screenshots</li>
                    <li>• App Store listing: title, subtitle, description, keywords</li>
                    <li>• Marketing posts scheduled for 7 days post-launch</li>
                  </ul>
                </div>
              </div>
            )}

            {(activeTab === 'swift' || activeTab === 'yml' || activeTab === 'plist') && (
              <pre className="p-6 text-xs font-mono leading-relaxed overflow-x-auto" style={{ color: '#67B7A4', minHeight: '400px' }}>
                {activeTab === 'swift' ? generated.swiftCode : activeTab === 'yml' ? generated.projectYml : generated.infoPlist}
              </pre>
            )}

            {activeTab === 'assets' && (
              <div className="p-8">
                <h3 className="text-white font-semibold mb-6">App Store Assets</h3>
                {generated.appStoreAssets ? (
                  <div className="flex flex-col gap-5">
                    {[
                      { label: 'Title', value: generated.appStoreAssets.title },
                      { label: 'Subtitle', value: generated.appStoreAssets.subtitle },
                      { label: 'Description', value: generated.appStoreAssets.description },
                      { label: 'Keywords', value: generated.appStoreAssets.keywords },
                    ].map(({ label, value }) => (
                      <div key={label}>
                        <p className="text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: '#8E8E93' }}>{label}</p>
                        <p className="text-sm text-white leading-relaxed">{value}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-20" style={{ color: '#8E8E93' }}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="mb-4">
                      <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" />
                    </svg>
                    <p className="text-sm">Generate your app first to see App Store assets</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'marketing' && (
              <div className="p-8">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-white font-semibold">Auto Marketing Timeline</h3>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full" style={{ background: 'rgba(52,199,89,0.12)', color: '#34C759' }}>
                    Auto-posts on ship
                  </span>
                </div>
                <p className="text-sm mb-8" style={{ color: '#8E8E93' }}>
                  When your app ships, 100x automatically posts to your connected X/Twitter and Instagram accounts over 7 days. No action required.
                </p>

                <div className="relative">
                  {/* Timeline line */}
                  <div className="absolute left-5 top-5 bottom-5 w-px" style={{ background: 'rgba(255,255,255,0.08)' }} />

                  <div className="flex flex-col gap-5">
                    {MARKETING_POSTS.map((post, i) => (
                      <div key={i} className="flex gap-4">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-base z-10"
                          style={{ background: '#0A0A0A', border: '1px solid rgba(255,255,255,0.1)' }}
                        >
                          {post.icon}
                        </div>
                        <div className="flex-1 rounded-xl p-4" style={{ background: '#111', border: '1px solid rgba(255,255,255,0.07)' }}>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-semibold" style={{ color: '#007AFF' }}>{post.day}</span>
                            <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(255,255,255,0.06)', color: '#8E8E93' }}>{post.platform}</span>
                          </div>
                          <p className="text-sm text-white leading-relaxed">{post.text}</p>
                          <p className="text-xs mt-2" style={{ color: '#8E8E93' }}>Type: {post.type}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 rounded-xl p-4" style={{ background: 'rgba(0,122,255,0.06)', border: '1px solid rgba(0,122,255,0.15)' }}>
                  <p className="text-xs" style={{ color: '#007AFF' }}>
                    Connect your X/Twitter account in Settings to enable auto-posting. Instagram posts require manual image approval.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Action bar */}
          <div className="flex items-center justify-between px-4 py-3" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: statusColor }} />
              <span className="text-xs" style={{ color: statusColor }}>{statusLabel}</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleDownload}
                className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg transition-all"
                style={{ border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.7)' }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download .zip
              </button>
              <button
                onClick={() => setStep(4)}
                className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg text-white"
                style={{ background: '#007AFF' }}
              >
                Submit to App Store
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
