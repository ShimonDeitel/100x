'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

const CODE_LINES = [
  'import SwiftUI',
  '',
  'struct HabitTrackerApp: App {',
  '    var body: some Scene {',
  '        WindowGroup { ContentView() }',
  '    }',
  '}',
  '',
  'struct ContentView: View {',
  '    @StateObject var vm = HabitViewModel()',
  '    @State var showAdd = false',
  '',
  '    var body: some View {',
  '        NavigationStack {',
  '            List(vm.habits) { habit in',
  '                HabitRow(habit: habit)',
  '                    .swipeActions {',
  '                        Button(role: .destructive) {',
  '                            vm.delete(habit)',
  '                        } label: {',
  '                            Label("Delete", systemImage: "trash")',
  '                        }',
  '                    }',
  '            }',
  '            .navigationTitle("Habits")',
  '            .toolbar {',
  '                Button(action: { showAdd = true }) {',
  '                    Image(systemName: "plus")',
  '                }',
  '            }',
  '        }',
  '        .sheet(isPresented: $showAdd) {',
  '            AddHabitSheet(vm: vm)',
  '        }',
  '    }',
  '}',
]

export default function Hero() {
  const [visibleLines, setVisibleLines] = useState(0)

  useEffect(() => {
    if (visibleLines >= CODE_LINES.length) return
    const t = setTimeout(() => setVisibleLines(v => v + 1), 60)
    return () => clearTimeout(t)
  }, [visibleLines])

  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-28 pb-20">
      {/* Badge */}
      <div
        className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-10 animate-fade-in-up"
        style={{ border: '1px solid rgba(0,122,255,0.3)', background: 'rgba(0,122,255,0.08)' }}
      >
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#007AFF' }} />
        <span className="text-xs font-medium" style={{ color: '#007AFF' }}>The world&apos;s most powerful iOS app builder</span>
      </div>

      {/* Headline */}
      <h1
        className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none mb-6 animate-fade-in-up-delay-1"
        style={{ letterSpacing: '-0.04em' }}
      >
        Your idea. Live on<br />
        the App Store.<br />
        <span style={{ color: '#007AFF' }}>In minutes.</span>
      </h1>

      {/* Subhead */}
      <p className="text-xl max-w-2xl leading-relaxed mb-10 animate-fade-in-up-delay-2" style={{ color: '#8E8E93' }}>
        100x uses Claude Opus, Sonnet, and the world&apos;s fastest AI models to build, compile,
        and ship production iOS apps. Not prototypes. Real apps.
      </p>

      {/* CTAs */}
      <div className="flex flex-col sm:flex-row gap-4 items-center mb-4 animate-fade-in-up-delay-3">
        <Link
          href="/builder"
          className="px-8 py-3.5 text-white font-semibold rounded-full text-base transition-all active:scale-95"
          style={{ background: '#007AFF' }}
          onMouseEnter={e => (e.currentTarget.style.background = '#0066DD')}
          onMouseLeave={e => (e.currentTarget.style.background = '#007AFF')}
        >
          Start building — $19/mo
        </Link>
        <a
          href="#how-it-works"
          className="px-8 py-3.5 text-white font-semibold rounded-full text-base transition-all"
          style={{ border: '1px solid rgba(255,255,255,0.2)' }}
          onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)')}
          onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)')}
        >
          Watch a demo
        </a>
      </div>
      <p className="text-xs mb-16" style={{ color: '#8E8E93' }}>
        No Apple Developer knowledge needed. Connect your account in 60 seconds.
      </p>

      {/* Terminal window */}
      <div
        className="w-full max-w-3xl rounded-2xl overflow-hidden animate-fade-in-up-delay-3"
        style={{ border: '1px solid rgba(255,255,255,0.08)', background: '#0A0A0A' }}
      >
        {/* Title bar */}
        <div
          className="flex items-center gap-2 px-4 py-3"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}
        >
          <div className="w-3 h-3 rounded-full" style={{ background: '#FF5F57' }} />
          <div className="w-3 h-3 rounded-full" style={{ background: '#FEBC2E' }} />
          <div className="w-3 h-3 rounded-full" style={{ background: '#28C840' }} />
          <span className="ml-3 text-xs" style={{ color: '#8E8E93', fontFamily: 'monospace' }}>HabitTracker/ContentView.swift — 100x generating...</span>
          <div className="ml-auto flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#007AFF', animation: 'pulse 1.5s ease-in-out infinite' }} />
            <span className="text-xs" style={{ color: '#007AFF' }}>Live</span>
          </div>
        </div>

        {/* Code */}
        <div className="text-left p-6 font-mono text-sm leading-relaxed overflow-hidden" style={{ minHeight: '360px' }}>
          {CODE_LINES.slice(0, visibleLines).map((line, i) => (
            <div key={i} className="flex">
              <span className="select-none mr-6 text-right w-6 shrink-0" style={{ color: 'rgba(255,255,255,0.2)', fontSize: '11px', lineHeight: '1.6' }}>
                {i + 1}
              </span>
              <span style={{ color: getLineColor(line) }}>{line || ' '}</span>
              {i === visibleLines - 1 && visibleLines < CODE_LINES.length && (
                <span className="cursor-blink" />
              )}
            </div>
          ))}
        </div>

        {/* Status bar */}
        <div
          className="px-4 py-2 flex items-center justify-between"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)', background: 'rgba(0,122,255,0.06)' }}
        >
          <span className="text-xs" style={{ color: '#8E8E93' }}>Swift 5.9 · iOS 17.0+ · SwiftUI</span>
          <span className="text-xs" style={{ color: '#007AFF' }}>Claude Sonnet generating...</span>
        </div>
      </div>
    </section>
  )
}

function getLineColor(line: string): string {
  if (line.startsWith('import ')) return '#FC6A5D'
  if (line.includes('struct ') || line.includes('class ') || line.includes('var body') || line.includes('App {') || line.includes('View {')) return '#FC6A5D'
  if (line.includes('@StateObject') || line.includes('@State') || line.includes('@Environment')) return '#9B88DC'
  if (line.includes('"') || line.includes("'")) return '#FC6A5D'
  if (line.includes('//')) return 'rgba(255,255,255,0.35)'
  if (line.trim().startsWith('.')) return '#8DC4E3'
  if (line.includes('Button') || line.includes('List') || line.includes('Text') || line.includes('Image') || line.includes('VStack') || line.includes('HStack') || line.includes('NavigationStack') || line.includes('Label')) return '#67B7A4'
  return 'rgba(255,255,255,0.85)'
}
