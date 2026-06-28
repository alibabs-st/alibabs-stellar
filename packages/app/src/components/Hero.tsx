"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";

export default function Hero() {
  const router = useRouter();
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (location) params.set("location", location);
    router.push(`/workers?${params.toString()}`);
  }

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background photo */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 transition-transform duration-[8000ms] ease-out"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1585704032915-c3400305e979?w=1600&q=80')" }}
        aria-hidden="true"
      />
      {/* Dark overlay with gold tint */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(10,8,0,0.93) 0%, rgba(30,18,0,0.88) 50%, rgba(45,25,0,0.82) 100%)" }} aria-hidden="true" />

      {/* Gold glow orbs */}
      <div className="absolute top-20 left-10 w-64 h-64 rounded-full blur-3xl animate-float pointer-events-none" style={{ background: "rgba(245,158,11,0.08)" }} />
      <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full blur-3xl animate-float pointer-events-none" style={{ background: "rgba(245,158,11,0.06)", animationDelay: "2s" }} />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 py-24 text-center text-white">
        <span className="animate-fade-up inline-block mb-4 rounded-full px-4 py-1.5 text-sm font-medium backdrop-blur-sm opacity-0"
          style={{ background: "rgba(245,158,11,0.15)", border: "1px solid rgba(251,191,36,0.3)", color: "#fbbf24" }}>
          Decentralised · Community-Curated · Stellar-Powered
        </span>

        <h1 className="animate-fade-up-delay-1 text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 drop-shadow-lg opacity-0">
          Skilled Workers,<br />
          <span style={{ color: "#fbbf24" }}>Verified by the Community</span>
        </h1>

        <p className="animate-fade-up-delay-2 text-lg sm:text-xl mb-10 max-w-2xl mx-auto leading-relaxed opacity-0"
          style={{ color: "rgba(251,191,36,0.65)" }}>
          Alibabs is a trustless protocol on Stellar. Workers are listed on-chain by community curators —
          no middlemen, no gatekeepers. Payments flow directly between you and the tradesperson.
        </p>

        <form
          onSubmit={handleSubmit}
          className="animate-fade-up-delay-3 flex flex-col gap-3 sm:flex-row sm:justify-center max-w-2xl mx-auto mb-10 rounded-2xl p-3 opacity-0"
          style={{ background: "rgba(255,255,255,0.06)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.12)" }}
        >
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "rgba(251,191,36,0.5)" }} />
            <input type="text" placeholder="Category (e.g. Plumber)" value={category} onChange={e => setCategory(e.target.value)}
              className="w-full rounded-xl pl-9 pr-4 py-3 text-white placeholder-white/40 focus:outline-none text-sm transition-all focus:ring-2"
              style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", "--tw-ring-color": "#f59e0b" } as React.CSSProperties}
              aria-label="Worker category" />
          </div>
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "rgba(251,191,36,0.5)" }} />
            <input type="text" placeholder="Location (e.g. Lagos)" value={location} onChange={e => setLocation(e.target.value)}
              className="w-full rounded-xl pl-9 pr-4 py-3 text-white placeholder-white/40 focus:outline-none text-sm transition-all"
              style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)" }}
              aria-label="Location" />
          </div>
          <button type="submit"
            className="rounded-xl font-semibold px-6 py-3 flex items-center justify-center gap-2 whitespace-nowrap active:scale-95 text-[#05080f] transition-all"
            style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)", boxShadow: "0 0 20px rgba(245,158,11,0.35)" }}>
            Search <ArrowRight size={18} />
          </button>
        </form>

        <div className="animate-fade-up-delay-3 flex flex-col sm:flex-row gap-4 justify-center items-center opacity-0">
          <Link href="/auth/register"
            className="inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-xl active:scale-95 text-[#05080f] transition-all"
            style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)", boxShadow: "0 0 20px rgba(245,158,11,0.30)" }}>
            Get Started <ArrowRight size={18} />
          </Link>
          <Link href="/workers"
            className="inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-xl hover:bg-white/10 active:scale-95 transition-all"
            style={{ border: "2px solid rgba(251,191,36,0.4)", color: "#fbbf24" }}>
            Browse All Workers
          </Link>
        </div>

        {/* Stats */}
        <div className="animate-fade-up-delay-3 mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto opacity-0">
          {[["500+", "On-Chain Workers"], ["2,000+", "Jobs Done"], ["0", "Middlemen"]].map(([val, label]) => (
            <div key={label} className="text-center group cursor-default">
              <div className="text-2xl font-bold text-white transition-colors duration-300" style={{ color: "#fbbf24" }}>{val}</div>
              <div className="text-xs mt-1" style={{ color: "rgba(251,191,36,0.55)" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
