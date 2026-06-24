"use client";

import Link from "next/link";
import Image from "next/image";
import { useReveal } from "@/hooks/useReveal";

const WORKERS = [
  {
    id: "1", name: "Emeka Okafor", category: "Plumbing", rating: 4.9, jobs: 120,
    photo: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=400&q=80",
  },
  {
    id: "2", name: "Aisha Bello", category: "Electrical", rating: 4.8, jobs: 95,
    photo: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
  },
  {
    id: "3", name: "Kwame Asante", category: "Carpentry", rating: 4.9, jobs: 80,
    photo: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80",
  },
  {
    id: "4", name: "Fatima Hassan", category: "Painting", rating: 4.7, jobs: 60,
    photo: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400&q=80",
  },
  {
    id: "5", name: "Chidi Nwosu", category: "Welding", rating: 5.0, jobs: 45,
    photo: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&q=80",
  },
  {
    id: "6", name: "Ngozi Eze", category: "Cleaning", rating: 4.8, jobs: 200,
    photo: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&q=80",
  },
];

export default function FeaturedWorkers() {
  const sectionRef = useReveal();

  return (
    <section ref={sectionRef as React.RefObject<HTMLElement>} className="px-4 py-20 bg-[#060f1e]">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="reveal text-blue-400 text-sm font-semibold uppercase tracking-wider mb-2">Verified on Stellar</p>
            <h2 className="reveal reveal-delay-1 text-3xl font-bold text-white">Featured Workers</h2>
          </div>
          <Link href="/workers" className="reveal reveal-delay-2 text-sm text-blue-400 hover:text-blue-300 font-medium transition-colors hidden sm:block">
            View all →
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WORKERS.map((worker, i) => (
            <div
              key={worker.id}
              className={`reveal reveal-delay-${Math.min(i + 2, 8)} card-hover group rounded-2xl border border-blue-900/50 bg-[#0d1f3c] overflow-hidden hover:border-blue-500/50`}
            >
              {/* Worker photo banner */}
              <div className="relative h-40 w-full overflow-hidden bg-blue-900/30">
                <Image
                  src={worker.photo}
                  alt={`${worker.name} at work`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1f3c] to-transparent" />
                {/* Rating badge */}
                <span className="absolute top-3 right-3 bg-[#0d1f3c]/80 backdrop-blur-sm border border-blue-500/30 text-yellow-400 text-xs font-semibold px-2 py-1 rounded-full">
                  ⭐ {worker.rating}
                </span>
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="font-semibold text-white">{worker.name}</p>
                    <span className="inline-block mt-1 text-xs font-medium bg-blue-500/20 text-blue-300 border border-blue-500/30 px-2 py-0.5 rounded-full">
                      {worker.category}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm text-blue-200/60 mb-4">
                  <span>{worker.jobs} jobs completed</span>
                </div>
                <Link
                  href={`/workers/${worker.id}`}
                  className="block text-center rounded-xl border border-blue-500/40 text-blue-300 font-medium py-2 text-sm hover:bg-blue-500/20 hover:border-blue-400 active:scale-95 transition-all"
                >
                  View Profile
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center sm:hidden">
          <Link href="/workers" className="inline-block rounded-xl bg-blue-500 text-white font-semibold px-8 py-3 hover:bg-blue-400 active:scale-95 transition-all">
            See All Workers
          </Link>
        </div>
      </div>
    </section>
  );
}
