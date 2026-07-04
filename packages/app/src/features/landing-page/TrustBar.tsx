'use client'

import { useEffect, useRef, useState } from 'react'

const stats = [
  { value: "0%", label: "Platform fee", numeric: 0, suffix: "%", live: false },
  { value: "3s", label: "Settlement time", numeric: 3, suffix: "s", live: false },
  { value: "500+", label: "Verified workers", numeric: 500, suffix: "+", live: true },
  { value: "On-chain", label: "Worker registry", numeric: null, suffix: "", live: false },
]

function useCountUp(target: number | null, duration = 1200, active: boolean) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!active || target === null) return
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [active, target, duration])
  return count
}

function StatCard({ value, label, numeric, suffix, live, active, index }: {
  value: string; label: string; numeric: number | null; suffix: string;
  live: boolean; active: boolean; index: number
}) {
  const count = useCountUp(numeric, 1200, active)
  const display = numeric !== null ? `${count}${suffix}` : value

  return (
    <div
      className="flex flex-col items-center text-center gap-1 rounded-xl px-3 py-4 transition-all duration-700 hover:bg-[rgba(245,158,11,0.06)]"
      style={{
        opacity: active ? 1 : 0,
        transform: active ? 'translateY(0)' : 'translateY(16px)',
        transitionDelay: `${index * 120}ms`,
      }}
    >
      <div className="flex items-center gap-1.5">
        {live && (
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: "#22c55e" }} />
            <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: "#22c55e" }} />
          </span>
        )}
        <span
          className="text-2xl font-black tabular-nums"
          style={{ color: "#fbbf24", textShadow: "0 0 20px rgba(251,191,36,0.4)" }}
        >
          {display}
        </span>
      </div>
      <span className="text-xs font-medium uppercase tracking-wider" style={{ color: "#a0b0cc" }}>{label}</span>
    </div>
  )
}

export default function TrustBar() {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setActive(true); observer.disconnect() } },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section style={{ background: "#0c1220", borderTop: "1px solid #1e2a42", borderBottom: "1px solid #1e2a42" }}>
      <div ref={ref} className="mx-auto max-w-5xl px-4 py-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
        {stats.map((s, i) => (
          <StatCard key={s.label} {...s} active={active} index={i} />
        ))}
      </div>
    </section>
  )
}
