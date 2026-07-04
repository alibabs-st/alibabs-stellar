"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, MapPin, SlidersHorizontal, X } from "lucide-react";
import type { Category } from "@/types";

interface Props {
  categories: Category[];
  defaults: {
    search?: string;
    location?: string;
    minRating?: string;
    available?: string;
    listedSince?: string;
    category?: string;
  };
  hasFilters: boolean;
}

export default function WorkersFilterPanel({ categories, defaults, hasFilters }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(defaults.search ?? "");
  const [location, setLocation] = useState(defaults.location ?? "");
  const [moreOpen, setMoreOpen] = useState(false);
  const [minRating, setMinRating] = useState(defaults.minRating ?? "");
  const moreRef = useRef<HTMLDivElement>(null);

  // close more filters on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  function buildParams(overrides: Record<string, string>) {
    const p = new URLSearchParams(searchParams.toString());
    Object.entries(overrides).forEach(([k, v]) => {
      if (v) p.set(k, v); else p.delete(k);
    });
    p.delete("page");
    return p.toString();
  }

  function applySearch(e: React.FormEvent) {
    e.preventDefault();
    router.push(`/workers?${buildParams({ search, location, minRating })}`);
    setMoreOpen(false);
  }

  function setCategory(id: string) {
    router.push(`/workers?${buildParams({ category: id })}`);
  }

  function clearAll() {
    setSearch(""); setLocation(""); setMinRating("");
    router.push("/workers");
  }

  const activeCategory = defaults.category ?? "";

  return (
    <div className="mb-8 flex flex-col gap-4">

      {/* Search + location bar */}
      <form onSubmit={applySearch}
        className="flex flex-col gap-2 sm:flex-row sm:items-center"
        style={{ background: "#0c1220", border: "1px solid #1e2a42", borderRadius: "14px", padding: "10px 14px" }}>

        {/* Search */}
        <div className="flex flex-1 items-center gap-2">
          <Search size={16} style={{ color: "#5a6e8a", flexShrink: 0 }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name or skill…"
            className="flex-1 bg-transparent text-sm text-white outline-none placeholder-[#5a6e8a]"
          />
        </div>

        <div className="hidden sm:block w-px h-5" style={{ background: "#1e2a42" }} />

        {/* Location */}
        <div className="flex flex-1 items-center gap-2">
          <MapPin size={16} style={{ color: "#5a6e8a", flexShrink: 0 }} />
          <input
            value={location}
            onChange={e => setLocation(e.target.value)}
            placeholder="City or area…"
            className="flex-1 bg-transparent text-sm text-white outline-none placeholder-[#5a6e8a]"
          />
        </div>

        <button type="submit"
          className="rounded-xl px-5 py-2 text-sm font-semibold text-[#05080f] transition-all hover:brightness-110 shrink-0"
          style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)" }}>
          Search
        </button>
      </form>

      {/* Category pills + more filters */}
      <div className="flex items-center gap-2 flex-wrap">

        {/* All pill */}
        <button
          onClick={() => setCategory("")}
          className="rounded-full px-4 py-1.5 text-xs font-semibold transition-all"
          style={activeCategory === ""
            ? { background: "linear-gradient(135deg,#fbbf24,#f59e0b)", color: "#05080f" }
            : { background: "#0c1220", border: "1px solid #1e2a42", color: "#a0b0cc" }}>
          All
        </button>

        {categories.slice(0, 8).map(c => (
          <button key={c.id}
            onClick={() => setCategory(c.id)}
            className="rounded-full px-4 py-1.5 text-xs font-semibold transition-all"
            style={activeCategory === c.id
              ? { background: "linear-gradient(135deg,#fbbf24,#f59e0b)", color: "#05080f" }
              : { background: "#0c1220", border: "1px solid #1e2a42", color: "#a0b0cc" }}>
            {c.icon} {c.name}
          </button>
        ))}

        {/* More filters dropdown */}
        <div className="relative ml-auto" ref={moreRef}>
          <button
            onClick={() => setMoreOpen(v => !v)}
            className="flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all"
            style={{ background: "#0c1220", border: "1px solid #1e2a42", color: "#a0b0cc" }}>
            <SlidersHorizontal size={13} />
            More filters
            {minRating && (
              <span className="flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold text-[#05080f]"
                style={{ background: "#f59e0b" }}>1</span>
            )}
          </button>

          {moreOpen && (
            <div className="absolute right-0 top-10 z-50 w-64 rounded-2xl p-4 shadow-2xl flex flex-col gap-4"
              style={{ background: "#0c1220", border: "1px solid #1e2a42" }}>
              <div>
                <label className="mb-1.5 block text-xs font-medium" style={{ color: "#a0b0cc" }}>Min Rating</label>
                <select value={minRating} onChange={e => setMinRating(e.target.value)}
                  className="w-full rounded-lg border border-[#1e2a42] bg-[#05080f] px-3 py-2 text-sm text-white outline-none focus:ring-1 focus:ring-[#f59e0b]">
                  <option value="">Any rating</option>
                  {[4,3,2,1].map(r => <option key={r} value={r}>{"★".repeat(r)} {r}+ stars</option>)}
                </select>
              </div>
              <button
                onClick={applySearch as any}
                className="w-full rounded-xl py-2 text-sm font-semibold text-[#05080f] transition-all hover:brightness-110"
                style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)" }}>
                Apply
              </button>
            </div>
          )}
        </div>

        {/* Clear all */}
        {hasFilters && (
          <button onClick={clearAll}
            className="flex items-center gap-1 text-xs transition-colors hover:text-white"
            style={{ color: "#f59e0b" }}>
            <X size={12} /> Clear all
          </button>
        )}
      </div>
    </div>
  );
}
