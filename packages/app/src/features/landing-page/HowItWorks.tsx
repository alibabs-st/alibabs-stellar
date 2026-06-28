'use client'

import { useEffect, useRef, useState } from 'react'

const steps = [
  {
    number: "01",
    icon: "🔍",
    title: "Search & Discover",
    description: "Browse by skill, category, or location. Filter local tradespeople or global remote freelancers — all in one place.",
  },
  {
    number: "02",
    icon: "✅",
    title: "Hire with Confidence",
    description: "Every profile is community-curated or self-verified with on-chain history, ratings, and portfolio proof.",
  },
  {
    number: "03",
    icon: "⛓️",
    title: "Pay Directly On-Chain",
    description: "Funds are held in Stellar Soroban escrow and released milestone by milestone. No middlemen take a cut.",
  },
]

function Step({ number, icon, title, description, index, isLast }: (typeof steps)[0] & { index: number; isLast: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="relative flex flex-col items-center">
      {/* Connector line between steps */}
      {!isLast && (
        <div
          className="hidden sm:block absolute top-8 left-[calc(50%+2.5rem)] w-[calc(100%-5rem)] h-px"
          style={{ background: "linear-gradient(90deg, rgba(245,158,11,0.4), rgba(245,158,11,0.1))" }}
        />
      )}
      <div
        ref={ref}
        style={{ transitionDelay: `${index * 180}ms` }}
        className={`flex flex-col items-center text-center transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        {/* Icon circle */}
        <div
          className="relative mb-5 flex h-16 w-16 items-center justify-center rounded-full text-2xl shadow-lg"
          style={{ background: "rgba(245,158,11,0.1)", border: "2px solid rgba(245,158,11,0.3)" }}
        >
          {icon}
          <span
            className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-black text-[#05080f]"
            style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)" }}
          >
            {number}
          </span>
        </div>
        <h3 className="mb-2 text-base font-bold text-white">{title}</h3>
        <p className="max-w-[220px] text-sm leading-relaxed" style={{ color: "#a0b0cc" }}>{description}</p>
      </div>
    </div>
  )
}

export default function HowItWorks() {
  return (
    <section className="px-4 py-24" style={{ background: "#05080f" }}>
      <div className="mx-auto max-w-5xl">
        <div className="mb-16 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest" style={{ color: "#f59e0b" }}>
            Simple Process
          </p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">From Search to Settlement</h2>
          <p className="mt-4 text-base max-w-xl mx-auto" style={{ color: "#a0b0cc" }}>
            No agencies, no middlemen. Connect directly with verified workers and pay on-chain in minutes.
          </p>
        </div>
        <div className="grid gap-12 sm:grid-cols-3 sm:gap-6">
          {steps.map((step, i) => (
            <Step key={step.title} {...step} index={i} isLast={i === steps.length - 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
