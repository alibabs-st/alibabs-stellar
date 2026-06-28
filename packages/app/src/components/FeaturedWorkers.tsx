"use client";

import Link from "next/link";
import Image from "next/image";
import { useReveal } from "@/hooks/useReveal";

const WORKERS = [
  { id: "1", name: "Emeka Okafor",  category: "Plumbing",   rating: 4.9, jobs: 120, photo: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=400&q=80" },
  { id: "2", name: "Aisha Bello",   category: "Electrical", rating: 4.8, jobs: 95,  photo: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80" },
  { id: "3", name: "Kwame Asante",  category: "Carpentry",  rating: 4.9, jobs: 80,  photo: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80" },
  { id: "4", name: "Fatima Hassan", category: "Painting",   rating: 4.7, jobs: 60,  photo: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400&q=80" },
  { id: "5", name: "Chidi Nwosu",   category: "Welding",    rating: 5.0, jobs: 45,  photo: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&q=80" },
  { id: "6", name: "Ngozi Eze",     category: "Cleaning",   rating: 4.8, jobs: 200, photo: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&q=80" },
];

export default function FeaturedWorkers() {
  const sectionRef = useReveal();

  return (
    <section ref={sectionRef as React.RefObject<HTMLElement>} className="px-4 py-20 bg-[#05080f]">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="reveal text-sm font-semibold uppercase tracking-wider mb-2" style={{ color: "#f59e0b" }}>Verified on Stellar</p>
            <h2 className="reveal reveal-delay-1 text-3xl font-bold text-white">Featured Workers</h2>
          </div>
          <Link href="/workers" className="reveal reveal-delay-2 text-sm font-medium transition-colors hidden sm:block" style={{ color: "#f59e0b" }}>
            View all →
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WORKERS.map((worker, i) => (
            <div key={worker.id}
              className={`reveal reveal-delay-${Math.min(i + 2, 8)} card-hover group rounded-2xl overflow-hidden`}
              style={{ border: "1px solid #1e2a42", background: "#0c1220" }}
            >
              <div className="relative h-40 w-full overflow-hidden" style={{ background: "#0f1628" }}>
                <Image src={worker.photo} alt={`${worker.name} at work`} fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500" unoptimized />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c1220] to-transparent" />
                <span className="absolute top-3 right-3 backdrop-blur-sm text-yellow-400 text-xs font-semibold px-2 py-1 rounded-full"
                  style={{ background: "rgba(10,15,30,0.80)", border: "1px solid rgba(245,158,11,0.25)" }}>
                  ⭐ {worker.rating}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="font-semibold text-white">{worker.name}</p>
                    <span className="inline-block mt-1 text-xs font-medium px-2 py-0.5 rounded-full"
                      style={{ background: "rgba(245,158,11,0.12)", color: "#fbbf24", border: "1px solid rgba(245,158,11,0.25)" }}>
                      {worker.category}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm mb-4" style={{ color: "rgba(251,191,36,0.45)" }}>
                  <span>{worker.jobs} jobs completed</span>
                </div>
                <Link href={`/workers/${worker.id}`}
                  className="block text-center rounded-xl font-medium py-2 text-sm active:scale-95 transition-all text-[#05080f]"
                  style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)" }}>
                  View Profile
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center sm:hidden">
          <Link href="/workers" className="inline-block rounded-xl font-semibold px-8 py-3 active:scale-95 transition-all text-[#05080f]"
            style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)" }}>
            See All Workers
          </Link>
        </div>
      </div>
    </section>
  );
}
