"use client";

import { useEffect, useRef, useState } from "react";

const STATS = [
  { label: "Platform fee",     display: "0%",       live: false },
  { label: "Settlement time",  display: "~3s",      live: false },
  { label: "Verified workers", display: "500+",     live: true  },
  { label: "Worker registry",  display: "On-chain", live: false },
];

export default function StatsBar() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section style={{ background: "#0c1220", borderTop: "1px solid #1e2a42", borderBottom: "1px solid #1e2a42" }}>
      <div ref={ref} className="mx-auto max-w-5xl px-4 py-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
        {STATS.map((s, i) => (
          <div
            key={s.label}
            className="flex flex-col items-center text-center gap-1 rounded-xl px-3 py-4"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(16px)",
              transition: `opacity 0.6s ease ${i * 100}ms, transform 0.6s ease ${i * 100}ms`,
            }}
          >
            <div className="flex items-center gap-1.5">
              {s.live && (
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: "#22c55e" }} />
                  <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: "#22c55e" }} />
                </span>
              )}
              <span className="text-2xl font-black" style={{ color: "#fbbf24", textShadow: "0 0 20px rgba(251,191,36,0.35)" }}>
                {s.display}
              </span>
            </div>
            <span className="text-xs font-medium uppercase tracking-wider" style={{ color: "#a0b0cc" }}>
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
