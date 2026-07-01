"use client";

import { useEffect, useState } from "react";

export default function SplashScreen() {
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Only show once per browser session
    if (sessionStorage.getItem("splash_shown")) return;

    setVisible(true);

    const fadeOut = setTimeout(() => setFading(true), 1800);
    const done = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem("splash_shown", "1");
    }, 2600);

    return () => {
      clearTimeout(fadeOut);
      clearTimeout(done);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      style={{
        background: "linear-gradient(135deg, #1a0f00 0%, #2d1a00 40%, #0a0600 100%)",
        opacity: fading ? 0 : 1,
        transition: fading ? "opacity 0.8s ease" : "none",
        pointerEvents: fading ? "none" : "auto",
      }}
    >
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(251,191,36,0.18) 0%, rgba(245,158,11,0.08) 50%, transparent 80%)",
        }}
      />

      {/* Logo + wordmark */}
      <div
        className="relative flex flex-col items-center gap-5"
        style={{
          opacity: fading ? 0 : 1,
          transform: fading ? "scale(0.95)" : "scale(1)",
          transition: "opacity 0.5s ease, transform 0.5s ease",
          animation: "splashEnter 0.6s cubic-bezier(0.34,1.56,0.64,1) forwards",
        }}
      >
        {/* Gold circle logo */}
        <div
          className="relative flex h-28 w-28 items-center justify-center rounded-full shadow-2xl"
          style={{
            background: "linear-gradient(135deg, #fbbf24 0%, #f59e0b 50%, #d97706 100%)",
            boxShadow: "0 0 60px rgba(251,191,36,0.4), 0 0 120px rgba(245,158,11,0.2)",
          }}
        >
          <div
            className="absolute inset-2 rounded-full"
            style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.25) 0%, transparent 60%)",
            }}
          />
          <svg width="60" height="60" viewBox="0 0 56 56" fill="none" aria-label="Alibabs">
            <path d="M28 8L6 48h8.5L20 38h16l5.5 10H50L28 8z" fill="rgba(0,0,0,0.12)" />
            <path
              d="M28 12L9 48h7l4.5-9h15L40 48h7L28 12z"
              stroke="white"
              strokeWidth="2.2"
              strokeLinejoin="round"
              fill="none"
            />
            <path d="M15.5 35h25" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="28" cy="8" r="2.5" fill="#92400e" />
          </svg>
        </div>

        {/* Wordmark */}
        <div className="flex flex-col items-center gap-1">
          <span className="text-5xl font-black tracking-tight text-white">
            Ali<span style={{ color: "#fbbf24" }}>babs</span>
          </span>
          <span
            className="text-xs font-medium tracking-[0.22em] uppercase"
            style={{ color: "rgba(251,191,36,0.55)" }}
          >
            Work Without Borders
          </span>
          {/* Stellar badge */}
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1"
            style={{ background: "rgba(251,191,36,0.08)", border: "1px solid rgba(251,191,36,0.2)" }}>
            <svg width="12" height="12" viewBox="0 0 32 32" fill="#fbbf24" aria-hidden="true">
              <path d="M23.5 10.5L9 17.5l1 2 14.5-7-1-2zM22.5 14.5L8 21.5l1 2 14.5-7-1-2z"/>
            </svg>
            <span className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: "#fbbf24" }}>
              Built on Stellar
            </span>
          </div>
        </div>

        {/* Progress bar */}
        <div
          className="h-[2px] w-36 overflow-hidden rounded-full"
          style={{ background: "rgba(255,255,255,0.08)" }}
        >
          <div
            style={{
              height: "100%",
              borderRadius: "9999px",
              background: "linear-gradient(90deg, #fbbf24, #f59e0b)",
              animation: "splashProgress 1.6s ease forwards",
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes splashEnter {
          from { opacity: 0; transform: scale(0.8); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes splashProgress {
          from { width: 0%; }
          to   { width: 100%; }
        }
      `}</style>
    </div>
  );
}
