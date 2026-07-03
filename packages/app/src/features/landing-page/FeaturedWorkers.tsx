import Image from 'next/image'
import Link from 'next/link'

interface Worker {
  id: string
  name: string
  avatar: string | null
  category: { name: string }
}

async function getFeaturedWorkers(): Promise<Worker[]> {
  const base = process.env.INTERNAL_API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api";
  try {
    const res = await fetch(`${base}/workers?limit=6`, { cache: "force-cache" });
    if (!res.ok) return [];
    const json = await res.json();
    return json.data ?? [];
  } catch {
    return [];
  }
}

export function FeaturedWorkersSkeleton() {
  return (
    <section className="px-4 py-16 max-w-6xl mx-auto">
      <div className="h-8 w-48 animate-pulse rounded-md" style={{ background: "#1e2a42" }} />
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="rounded-xl p-5 flex flex-col gap-4" style={{ background: "#0c1220", border: "1px solid #1e2a42" }}>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full animate-pulse shrink-0" style={{ background: "#1e2a42" }} />
              <div className="flex flex-col gap-2 flex-1">
                <div className="h-4 w-28 animate-pulse rounded" style={{ background: "#1e2a42" }} />
                <div className="h-3 w-16 animate-pulse rounded-full" style={{ background: "#1e2a42" }} />
              </div>
            </div>
            <div className="mt-auto h-9 w-full animate-pulse rounded-lg" style={{ background: "#1e2a42" }} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default async function FeaturedWorkers() {
  const workers = await getFeaturedWorkers()

  return (
    <section className="px-4 py-16 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold text-[#eef2ff] sm:text-3xl">Featured Workers</h2>

      {workers.length === 0 ? (
        <p className="mt-6 text-gray-500">No workers available yet. Check back soon.</p>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {workers.map((worker, index) => (
            <div key={worker.id} className="rounded-xl border border-[#1e2a42] bg-[#0c1220] p-5 flex flex-col gap-4 hover:border-[#2d1f00] transition-colors">
              <div className="flex items-center gap-4">
                {worker.avatar ? (
                  <Image
                    src={worker.avatar}
                    alt={worker.name}
                    width={56}
                    height={56}
                    priority={index === 0}
                    className="rounded-full object-cover"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-full flex items-center justify-center font-bold text-xl text-[#05080f]"
                    style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)" }}>
                    {worker.name.charAt(0)}
                  </div>
                )}
                <div>
                  <p className="font-semibold text-[#eef2ff]">{worker.name}</p>
                  <span className="inline-block mt-1 text-xs font-medium px-2 py-0.5 rounded-full" style={{ background: "rgba(245,158,11,0.15)", color: "#fbbf24" }}>
                    {worker.category.name}
                  </span>
                </div>
              </div>
              <Link
                href={`/workers/${worker.id}`}
                className="mt-auto text-center rounded-lg py-2 font-medium transition-colors text-[#05080f] hover:brightness-110"
                style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)" }}
              >
                View Profile
              </Link>
            </div>
          ))}
        </div>
      )}

      <div className="mt-10 text-center">
        <Link
          href="/workers"
          className="inline-block rounded-lg font-semibold px-8 py-3 text-[#05080f] transition-all hover:brightness-110 shadow-lg"
          style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)" }}
        >
          See All Workers
        </Link>
      </div>
    </section>
  )
}
