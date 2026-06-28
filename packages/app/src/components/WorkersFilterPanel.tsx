"use client";

import { useState, useEffect, useRef } from "react";
import { X, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import SearchAutocomplete from "@/components/SearchAutocomplete";
import type { Category } from "@/types";
import { cn } from "@/lib/utils";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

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

const INPUT_CLS = "w-full rounded-lg border border-[#1e2a42] bg-[#0f1628] px-3 py-2 text-sm text-[#eef2ff] outline-none focus:ring-2 focus:ring-[#f59e0b] focus:border-[#f59e0b] placeholder-[#5a6e8a]";

export default function WorkersFilterPanel({ categories, defaults, hasFilters }: Props) {
  const [open, setOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  const activeCount = [
    defaults.search, defaults.location, defaults.minRating,
    defaults.available, defaults.listedSince, defaults.category,
  ].filter(Boolean).length;

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (drawerRef.current && !drawerRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-black/40 transition-opacity duration-300",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      />

      {/* Drawer + pull tab */}
      <div ref={drawerRef} className="fixed left-0 top-0 z-50 flex h-full items-center">
        {/* Panel */}
        <div
          className={cn(
            "h-full w-72 overflow-y-auto border-r border-[#1e2a42] bg-[#05080f] shadow-2xl transition-transform duration-300 ease-in-out",
            open ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <div className="flex items-center justify-between border-b border-[#1e2a42] px-5 py-4">
            <div className="flex items-center gap-2">
              <SlidersHorizontal size={16} style={{ color: "#f59e0b" }} />
              <span className="font-semibold text-[#eef2ff]">Filters</span>
              {activeCount > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold text-[#05080f]"
                  style={{ background: "#f59e0b" }}>
                  {activeCount}
                </span>
              )}
            </div>
            <button onClick={() => setOpen(false)} className="rounded-lg p-1 text-[#5a6e8a] hover:text-[#eef2ff] transition-colors">
              <X size={18} />
            </button>
          </div>

          <form method="GET" className="flex flex-col gap-5 p-5">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#a0b0cc]">Search</label>
              <SearchAutocomplete name="search" defaultValue={defaults.search ?? ""} placeholder="Worker name…" />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#a0b0cc]">Location</label>
              <input name="location" defaultValue={defaults.location ?? ""} placeholder="City or area…" className={INPUT_CLS} />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#a0b0cc]">Min Rating</label>
              <select name="minRating" defaultValue={defaults.minRating ?? ""} className={INPUT_CLS}>
                <option value="">Any</option>
                {[1,2,3,4,5].map(r => <option key={r} value={r}>{"★".repeat(r)} {r}+</option>)}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#a0b0cc]">Available On</label>
              <select name="available" defaultValue={defaults.available ?? ""} className={INPUT_CLS}>
                <option value="">Any day</option>
                {DAYS.map((d, i) => <option key={i} value={i}>{d}</option>)}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#a0b0cc]">Listed Within</label>
              <select name="listedSince" defaultValue={defaults.listedSince ?? ""} className={INPUT_CLS}>
                <option value="">Any time</option>
                <option value="1">Last year</option>
                <option value="2">Last 2 years</option>
                <option value="5">Last 5 years</option>
              </select>
            </div>

            <div>
              <p className="mb-2 text-sm font-medium text-[#a0b0cc]">Category</p>
              <div className="flex flex-col gap-1.5">
                <label className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-[#eef2ff] hover:bg-[#0f1628]">
                  <input type="radio" name="category" value="" defaultChecked={!defaults.category} className="accent-[#f59e0b]" />
                  All
                </label>
                {categories.map(c => (
                  <label key={c.id} className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-[#eef2ff] hover:bg-[#0f1628]">
                    <input type="radio" name="category" value={c.id} defaultChecked={defaults.category === c.id} className="accent-[#f59e0b]" />
                    {c.icon} {c.name}
                  </label>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg py-2.5 text-sm font-semibold text-[#05080f] transition-all hover:brightness-110"
              style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)" }}
            >
              Apply Filters
            </button>

            {hasFilters && (
              <Link href="/workers" className="block text-center text-xs transition-colors hover:underline" style={{ color: "#f59e0b" }}>
                Clear all filters
              </Link>
            )}
          </form>
        </div>

        {/* Pull tab */}
        <button
          onClick={() => setOpen(v => !v)}
          aria-label="Toggle filters"
          className={cn(
            "flex flex-col items-center justify-center gap-1.5 rounded-r-xl px-2 py-5 text-[#05080f] shadow-lg transition-all duration-300 active:scale-95",
            open && "opacity-0 pointer-events-none"
          )}
          style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)" }}
        >
          <SlidersHorizontal size={16} />
          {activeCount > 0 && (
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#05080f] text-xs font-bold" style={{ color: "#f59e0b" }}>
              {activeCount}
            </span>
          )}
          <span className="[writing-mode:vertical-rl] text-xs font-bold tracking-wide rotate-180">
            Filters
          </span>
        </button>
      </div>
    </>
  );
}
