"use client";

import Link from "next/link";
import { useReveal } from "@/hooks/useReveal";

const CATEGORIES = [
  { id: "plumbing",    name: "Plumbing",    icon: "🔧", count: 24 },
  { id: "electrical",  name: "Electrical",  icon: "⚡", count: 18 },
  { id: "carpentry",   name: "Carpentry",   icon: "🪚", count: 15 },
  { id: "welding",     name: "Welding",     icon: "🔩", count: 12 },
  { id: "painting",    name: "Painting",    icon: "🎨", count: 20 },
  { id: "cleaning",    name: "Cleaning",    icon: "🧹", count: 30 },
  { id: "gardening",   name: "Gardening",   icon: "🌿", count: 10 },
  { id: "masonry",     name: "Masonry",     icon: "🧱", count: 8  },
];

export default function Categories() {
  const sectionRef = useReveal();

  return (
    <section ref={sectionRef as React.RefObject<HTMLElement>} className="px-4 py-20 bg-[#081224]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <p className="reveal text-blue-400 text-sm font-semibold uppercase tracking-wider mb-2">Community-curated listings</p>
          <h2 className="reveal reveal-delay-1 text-3xl font-bold text-white">Browse by Category</h2>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {CATEGORIES.map((cat, i) => (
            <Link
              key={cat.id}
              href={`/workers?category=${cat.id}`}
              className={`reveal reveal-delay-${Math.min(i + 2, 8)} card-hover group flex flex-col items-center gap-3 rounded-2xl border border-blue-900/50 bg-[#0d1f3c] p-6 hover:border-blue-500/60 hover:bg-blue-900/30`}
            >
              <span className="text-3xl group-hover:scale-125 transition-transform duration-300">{cat.icon}</span>
              <span className="font-semibold text-white text-sm">{cat.name}</span>
              <span className="text-xs text-blue-300/60 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded-full">
                {cat.count} workers
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
