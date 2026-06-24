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
      {/* Plumber background photo */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 transition-transform duration-[8000ms] ease-out"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1585704032915-c3400305e979?w=1600&q=80')",
        }}
        aria-hidden="true"
      />
      {/* Dark blue overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a1628]/93 via-[#0d2150]/88 to-[#1a3a6b]/80" aria-hidden="true" />

      {/* Floating glow orbs for depth */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl animate-float pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-blue-400/8 rounded-full blur-3xl animate-float pointer-events-none" style={{ animationDelay: "2s" }} aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 py-24 text-center text-white">
        <span className="animate-fade-up inline-block mb-4 rounded-full bg-blue-500/20 border border-blue-400/30 px-4 py-1.5 text-sm font-medium text-blue-200 backdrop-blur-sm opacity-0">
          Decentralised · Community-Curated · Stellar-Powered
        </span>

        <h1 className="animate-fade-up-delay-1 text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 drop-shadow-lg opacity-0">
          Skilled Workers,<br />
          <span className="text-blue-300">Verified by the Community</span>
        </h1>

        <p className="animate-fade-up-delay-2 text-lg sm:text-xl text-blue-100/90 mb-10 max-w-2xl mx-auto leading-relaxed opacity-0">
          Alibabs is a trustless protocol on Stellar. Workers are listed on-chain by community curators —
          no middlemen, no gatekeepers. Payments flow directly between you and the tradesperson.
        </p>

        <form
          onSubmit={handleSubmit}
          className="animate-fade-up-delay-3 flex flex-col gap-3 sm:flex-row sm:justify-center max-w-2xl mx-auto mb-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-3 opacity-0"
        >
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" />
            <input
              type="text"
              placeholder="Category (e.g. Plumber)"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl bg-white/10 border border-white/20 pl-9 pr-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm transition-all"
              aria-label="Worker category"
            />
          </div>
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" />
            <input
              type="text"
              placeholder="Location (e.g. Lagos)"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full rounded-xl bg-white/10 border border-white/20 pl-9 pr-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm transition-all"
              aria-label="Location"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-blue-500 hover:bg-blue-400 active:scale-95 text-white font-semibold px-6 py-3 transition-all flex items-center justify-center gap-2 whitespace-nowrap shadow-lg shadow-blue-500/30"
          >
            Search <ArrowRight size={18} />
          </button>
        </form>

        <div className="animate-fade-up-delay-3 flex flex-col sm:flex-row gap-4 justify-center items-center opacity-0">
          <Link
            href="/auth/register"
            className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-400 active:scale-95 text-white font-semibold px-6 py-3 rounded-xl transition-all shadow-lg shadow-blue-500/30"
          >
            Get Started <ArrowRight size={18} />
          </Link>
          <Link
            href="/workers"
            className="inline-flex items-center gap-2 border-2 border-white/40 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/10 hover:border-white/60 backdrop-blur-sm transition-all active:scale-95"
          >
            Browse All Workers
          </Link>
        </div>

        {/* Stats */}
        <div className="animate-fade-up-delay-3 mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto opacity-0">
          {[["500+", "On-Chain Workers"], ["2,000+", "Jobs Done"], ["0", "Middlemen"]].map(([val, label]) => (
            <div key={label} className="text-center group cursor-default">
              <div className="text-2xl font-bold text-white group-hover:text-blue-300 transition-colors duration-300">{val}</div>
              <div className="text-xs text-blue-200/80 mt-1">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
