"use client";

import { useEffect, useState } from "react";

type Phase = "idle" | "enter" | "hold" | "grow" | "exit" | "done";

export default function SplashScreen() {
  const [phase, setPhase] = useState<Phase>("idle");

  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      setPhase("done");
      return;
    }
    if (sessionStorage.getItem("splash_shown")) {
      setPhase("done");
      return;
    }
    setPhase("enter");
    const t1 = setTimeout(() => setPhase("hold"),  700);
    const t2 = setTimeout(() => setPhase("grow"),  2800);
    const t3 = setTimeout(() => setPhase("exit"),  4200);
    const t4 = setTimeout(() => {
      setPhase("done");
      sessionStorage.setItem("splash_shown", "1");
    }, 5100);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, []);

  if (phase === "idle" || phase === "done") return null;

  const visible = phase === "hold";
  const growing = phase === "grow";
  const exiting = phase === "exit";

  return (
    <div
      className="fixed inset-0 z-[9999] overflow-hidden bg-[#05080f]"
      style={{ opacity: exiting ? 0 : 1, transition: "opacity 0.9s ease" }}
    >
      {/* Golden ambient glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: growing
            ? "radial-gradient(ellipse 120% 120% at 50% 50%, rgba(234,179,8,0.28) 0%, rgba(245,158,11,0.16) 45%, transparent 75%)"
            : "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(234,179,8,0.12) 0%, transparent 70%)",
          transition: "background 1.4s ease",
        }}
      />

      {/* Centre group */}
      <div
        className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-5"
        style={{
          opacity: phase === "enter" ? 0 : 1,
          transform: `translate(-50%, -50%) scale(${phase === "enter" ? 0.7 : 1})`,
          transition: "opacity 0.6s ease, transform 0.6s cubic-bezier(0.34,1.56,0.64,1)",
        }}
      >
        {/* Logo circle — grows to fill screen */}
        <div
          style={{
            transform: growing ? "scale(14)" : "scale(1)",
            transition: growing
              ? "transform 1.6s cubic-bezier(0.25,0.46,0.45,0.94)"
              : "transform 0.6s ease",
            transformOrigin: "center center",
          }}
        >
          <div className="relative flex h-28 w-28 items-center justify-center rounded-full shadow-2xl shadow-amber-500/50"
            style={{ background: "linear-gradient(135deg, #fbbf24 0%, #f59e0b 50%, #d97706 100%)" }}
          >
            {/* Inner shine */}
            <div className="absolute inset-2 rounded-full"
              style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.25) 0%, transparent 60%)" }}
            />
            {/* A mark */}
            <svg width="60" height="60" viewBox="0 0 56 56" fill="none" aria-label="Alibabs">
              <path d="M28 8L6 48h8.5L20 38h16l5.5 10H50L28 8z" fill="rgba(0,0,0,0.12)" />
              <path
                d="M28 12L9 48h7l4.5-9h15L40 48h7L28 12z"
                stroke="white" strokeWidth="2.2" strokeLinejoin="round" fill="none"
              />
              <path d="M15.5 35h25" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
              {/* Top dot in deep gold */}
              <circle cx="28" cy="8" r="2.5" fill="#92400e" />
            </svg>
          </div>
        </div>

        {/* Wordmark + tagline — fade out as logo grows */}
        <div
          style={{
            opacity: growing || exiting ? 0 : 1,
            transform: growing ? "translateY(8px)" : "translateY(0)",
            transition: "opacity 0.5s ease, transform 0.5s ease",
          }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-5xl font-black tracking-tight text-white">
            Ali<span style={{ color: "#fbbf24" }}>babs</span>
          </span>
          <span className="text-xs font-medium tracking-[0.22em] uppercase"
            style={{ color: "rgba(251,191,36,0.55)" }}>
            Work Without Borders
          </span>
        </div>
      </div>

      {/* Progress bar — gold */}
      <div
        className="absolute bottom-10 left-1/2 h-[2px] w-36 -translate-x-1/2 overflow-hidden rounded-full"
        style={{
          background: "rgba(255,255,255,0.08)",
          opacity: growing || exiting ? 0 : 1,
          transition: "opacity 0.4s ease",
        }}
      >
        <div
          style={{
            height: "100%",
            borderRadius: "9999px",
            background: "linear-gradient(90deg, #fbbf24, #f59e0b)",
            width: visible || growing || exiting ? "100%" : "0%",
            transition: "width 1.8s ease",
          }}
        />
      </div>
    </div>
  );
}
