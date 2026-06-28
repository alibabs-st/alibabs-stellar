"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { LayoutGrid, Map } from "lucide-react";
import type { Worker } from "@/types";
import WorkerCard from "@/components/WorkerCard";
import EmptyState from "@/components/EmptyState";
import { cn } from "@/lib/utils";

// Load map only client-side (Leaflet requires window)
const WorkerMap = dynamic(() => import("@/components/WorkerMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[500px] items-center justify-center rounded-xl border border-[#1e2a42] bg-[#0c1220]">
      <div className="h-8 w-8 rounded-full border-2 border-[#2d1f00] border-t-[#f59e0b] animate-spin" />
    </div>
  ),
});

interface Props {
  workers: Worker[];
  hasFilters: boolean;
}

type View = "list" | "map";
const STORAGE_KEY = "bc_workers_view";

export default function WorkersViewToggle({ workers, hasFilters }: Props) {
  const [view, setView] = useState<View>("list");

  // Restore persisted view on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "map" || stored === "list") setView(stored);
  }, []);

  const changeView = (v: View) => {
    setView(v);
    localStorage.setItem(STORAGE_KEY, v);
  };

  return (
    <div className="flex-1">
      {/* Toggle */}
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-gray-500">
          {workers.length} worker{workers.length !== 1 ? "s" : ""} found
        </p>
        <div className="flex items-center rounded-lg border border-[#1e2a42] bg-[#0c1220] p-1 gap-1 shadow-sm">
          <button
            onClick={() => changeView("list")}
            aria-label="List view"
            className={cn(
              "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
              view === "list"
                ? "text-[#05080f]"
                : "text-[#a0b0cc] hover:bg-[#0f1628] hover:text-[#eef2ff]"
            )}
            style={view === "list" ? { background: "linear-gradient(135deg,#fbbf24,#f59e0b)" } : {}}
          >
            <LayoutGrid size={15} />
            List
          </button>
          <button
            onClick={() => changeView("map")}
            aria-label="Map view"
            className={cn(
              "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
              view === "map"
                ? "text-[#05080f]"
                : "text-[#a0b0cc] hover:bg-[#0f1628] hover:text-[#eef2ff]"
            )}
            style={view === "map" ? { background: "linear-gradient(135deg,#fbbf24,#f59e0b)" } : {}}
          >
            <Map size={15} />
            Map
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="min-h-[500px]">
        {view === "list" ? (
          workers.length === 0 ? (
            <EmptyState
              variant={hasFilters ? "no-search-results" : "no-workers"}
              ctaHref="/workers"
            />
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {workers.map((w) => (
                <WorkerCard key={w.id} worker={w} />
              ))}
            </div>
          )
        ) : (
          <div className="h-[500px]">
            <WorkerMap workers={workers} />
          </div>
        )}
      </div>
    </div>
  );
}
