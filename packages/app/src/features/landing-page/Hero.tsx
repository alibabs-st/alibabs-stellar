'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function Hero() {
  const router = useRouter()
  const [category, setCategory] = useState('')
  const [location, setLocation] = useState('')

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
      </div>
    </section>
  )
}
