'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

export default function Hero() {
  const router = useRouter()
  const [category, setCategory] = useState('')
  const [location, setLocation] = useState('')
  const { user } = useAuth()
  const webAppHref = user ? '/dashboard' : '/auth/register'

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const params = new URLSearchParams()
    if (category) params.set('category', category)
    if (location) params.set('location', location)
    router.push(`/workers?${params.toString()}`)
  }

  return (
    <section
      className="relative text-white px-4 py-24 sm:py-32 text-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #1a0f00 0%, #2d1a00 40%, #0a0600 100%)",
      }}
    >
      {/* Subtle golden glow overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 70% 60% at 50% 40%, rgba(251,191,36,0.12) 0%, rgba(245,158,11,0.06) 50%, transparent 80%)",
        }}
      />

      <div className="relative max-w-4xl mx-auto">
        {/* Stellar badge — like GrantFox leads with their chain identity */}
        <div className="flex justify-center mb-6">
          <a
            href="https://stellar.org"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest transition-all hover:brightness-110"
            style={{ background: "rgba(251,191,36,0.1)", border: "1px solid rgba(251,191,36,0.3)", color: "#fbbf24" }}
          >
            {/* Stellar logo mark */}
            <svg width="16" height="16" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <path d="M16 2C8.268 2 2 8.268 2 16s6.268 14 14 14 14-6.268 14-14S23.732 2 16 2z" fill="#fbbf24" opacity="0.15"/>
              <path d="M23.5 10.5L9 17.5l1 2 14.5-7-1-2zM22.5 14.5L8 21.5l1 2 14.5-7-1-2z" fill="#fbbf24"/>
            </svg>
            Built on Stellar
          </a>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6 tracking-tight">
          Find Skilled Workers{" "}
          <span style={{ color: "#fbbf24" }}>Near You</span>
        </h1>
        <p className="text-lg sm:text-xl mb-8 max-w-2xl mx-auto leading-relaxed"
          style={{ color: "rgba(251,191,36,0.65)" }}>
          Connect with trusted local tradespeople — plumbers, electricians, carpenters, and more.
          Secure payments powered by Stellar blockchain.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center max-w-2xl mx-auto mb-8"
        >
          <input
            type="text"
            placeholder="Category (e.g. Plumber)"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="flex-1 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2"
            style={{ "--tw-ring-color": "#f59e0b" } as React.CSSProperties}
            aria-label="Worker category"
          />
          <input
            type="text"
            placeholder="Location (e.g. Lagos)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="flex-1 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2"
            aria-label="Location"
          />
          <button
            type="submit"
            className="rounded-xl font-semibold px-6 py-3 flex items-center justify-center gap-2 whitespace-nowrap text-[#05080f] transition-all hover:brightness-110 shadow-lg"
            style={{ background: "linear-gradient(135deg, #fbbf24, #f59e0b)", boxShadow: "0 0 20px rgba(245,158,11,0.35)" }}
          >
            Browse Workers
            <ArrowRight size={18} />
          </button>
        </form>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/auth/register"
            className="inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-xl text-[#05080f] transition-all hover:brightness-110 shadow-lg"
            style={{ background: "linear-gradient(135deg, #fbbf24, #f59e0b)", boxShadow: "0 0 20px rgba(245,158,11,0.30)" }}
          >
            Get Started
            <ArrowRight size={18} />
          </Link>
          <Link
            href="/workers"
            className="inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-xl transition-colors"
            style={{
              border: "2px solid rgba(251,191,36,0.4)",
              color: "#fbbf24",
            }}
            onMouseEnter={e => (e.currentTarget.style.background = "rgba(251,191,36,0.08)")}
            onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
          >
            Browse All Workers
          </Link>
        </div>

        {/* App Store coming soon */}
        <div className="mt-10 flex flex-col items-center gap-3">
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#5a6e8a" }}>
            Mobile app coming soon
          </p>
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-center">
            {/* App Store badge */}
            <div
              className="flex items-center gap-3 rounded-xl px-5 py-3 cursor-not-allowed select-none"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}
              title="Coming soon"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="white" aria-hidden="true">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              <div className="text-left">
                <p className="text-[10px] leading-none" style={{ color: "#a0b0cc" }}>Coming soon on</p>
                <p className="text-sm font-semibold text-white leading-tight">App Store</p>
              </div>
            </div>

            {/* Google Play badge */}
            <div
              className="flex items-center gap-3 rounded-xl px-5 py-3 cursor-not-allowed select-none"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}
              title="Coming soon"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="white" aria-hidden="true">
                <path d="M3.18 23.76c.3.17.64.22.99.16l12.6-7.28-2.72-2.72-10.87 9.84zM.44 1.06C.17 1.4 0 1.88 0 2.53v18.94c0 .65.17 1.13.44 1.47l.08.07 10.61-10.61v-.25L.52.99l-.08.07zM20.49 10.34l-2.96-1.71-3.04 3.04 3.04 3.04 2.97-1.72c.85-.49.85-1.16-.01-1.65zM3.18.24l12.6 7.28-2.72 2.72L3.18.24z"/>
              </svg>
              <div className="text-left">
                <p className="text-[10px] leading-none" style={{ color: "#a0b0cc" }}>Coming soon on</p>
                <p className="text-sm font-semibold text-white leading-tight">Google Play</p>
              </div>
            </div>

            {/* Web app link */}
            <Link
              href={webAppHref}
              className="flex items-center gap-3 rounded-xl px-5 py-3 transition-all hover:brightness-110"
              style={{ background: "rgba(251,191,36,0.08)", border: "1px solid rgba(251,191,36,0.25)" }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              </svg>
              <div className="text-left">
                <p className="text-[10px] leading-none" style={{ color: "#a0b0cc" }}>Available now</p>
                <p className="text-sm font-semibold leading-tight" style={{ color: "#fbbf24" }}>
                  {user ? 'Go to Dashboard' : 'Use Web App'}
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
