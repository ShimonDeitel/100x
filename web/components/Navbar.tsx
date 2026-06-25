'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 border-b"
      style={{
        borderColor: 'rgba(255,255,255,0.08)',
        background: 'rgba(0,0,0,0.85)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="text-white font-bold text-xl tracking-tight">
          100x<span style={{ color: '#007AFF' }}>.</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="/#features" className="text-sm transition-colors" style={{ color: '#8E8E93' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
            onMouseLeave={e => (e.currentTarget.style.color = '#8E8E93')}>Features</Link>
          <Link href="/#how-it-works" className="text-sm transition-colors" style={{ color: '#8E8E93' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
            onMouseLeave={e => (e.currentTarget.style.color = '#8E8E93')}>How it works</Link>
          <Link href="/pricing" className="text-sm transition-colors" style={{ color: '#8E8E93' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
            onMouseLeave={e => (e.currentTarget.style.color = '#8E8E93')}>Pricing</Link>
          <Link href="/builder" className="text-sm transition-colors" style={{ color: '#8E8E93' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
            onMouseLeave={e => (e.currentTarget.style.color = '#8E8E93')}>Builder</Link>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Link href="/builder" className="text-sm transition-colors px-4 py-2" style={{ color: '#8E8E93' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
            onMouseLeave={e => (e.currentTarget.style.color = '#8E8E93')}>
            Sign in
          </Link>
          <Link
            href="/builder"
            className="text-sm font-semibold text-white px-5 py-2 rounded-full transition-all"
            style={{ background: '#007AFF' }}
            onMouseEnter={e => (e.currentTarget.style.background = '#0066DD')}
            onMouseLeave={e => (e.currentTarget.style.background = '#007AFF')}
          >
            Start building
          </Link>
        </div>

        <button
          className="md:hidden transition-colors"
          style={{ color: '#8E8E93' }}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            {menuOpen ? (
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            ) : (
              <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div
          className="md:hidden border-t px-6 py-4 flex flex-col gap-4"
          style={{ borderColor: 'rgba(255,255,255,0.08)', background: 'rgba(0,0,0,0.95)' }}
        >
          <Link href="/#features" className="text-sm" style={{ color: '#8E8E93' }} onClick={() => setMenuOpen(false)}>Features</Link>
          <Link href="/#how-it-works" className="text-sm" style={{ color: '#8E8E93' }} onClick={() => setMenuOpen(false)}>How it works</Link>
          <Link href="/pricing" className="text-sm" style={{ color: '#8E8E93' }} onClick={() => setMenuOpen(false)}>Pricing</Link>
          <Link href="/builder" className="text-sm" style={{ color: '#8E8E93' }} onClick={() => setMenuOpen(false)}>Builder</Link>
          <Link
            href="/builder"
            className="text-sm font-semibold text-white px-4 py-2 rounded-full text-center"
            style={{ background: '#007AFF' }}
            onClick={() => setMenuOpen(false)}
          >
            Start building
          </Link>
        </div>
      )}
    </nav>
  )
}
