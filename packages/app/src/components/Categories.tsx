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
          <p className="reveal text-sm font-semibold uppercase tracking-wider mb-2" style={{ color: "#f59e0b" }}>Community-curated listings</p>
          <h2 className="reveal reveal-delay-1 text-3xl font-bold text-white">Browse by Category</h2>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {CATEGORIES.map((cat, i) => (
            <Link
              key={cat.id}
              href={`/workers?category=${cat.id}`}
              className={`reveal reveal-delay-${Math.min(i + 2, 8)} card-hover group flex flex-col items-center gap-3 rounded-2xl p-6`}
              style={{ border: "1px solid #1e2a42", background: "#0c1220" }}
            >
              <span className="text-3xl group-hover:scale-125 transition-transform duration-300">{cat.icon}</span>
              <span className="font-semibold text-white text-sm">{cat.name}</span>
              <span className="text-xs px-2 py-0.5 rounded-full" style={{ color: "rgba(251,191,36,0.6)", background: "rgba(245,158,11,0.10)", border: "1px solid rgba(245,158,11,0.2)" }}>
                {cat.count} workers
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
