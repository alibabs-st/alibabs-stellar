import Link from 'next/link'

interface Category {
  id: string
  name: string
  icon: string | null
  _count: { workers: number }
}

async function getCategories(): Promise<Category[]> {
  const base = process.env.INTERNAL_API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api";
  try {
    const res = await fetch(`${base}/categories`, { cache: "force-cache" });
    if (!res.ok) return [];
    const json = await res.json();
    return json.data ?? [];
  } catch {
    return [];
  }
}

export default async function Categories() {
  const categories = await getCategories()

  if (categories.length === 0) return null;

  return (
    <section className="px-4 py-12" style={{ background: "#05080f" }}>
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-8 text-2xl font-bold text-white sm:text-3xl">Browse by Category</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/workers?category=${cat.id}`}
              className="flex flex-col items-center gap-2 rounded-xl p-5 transition-all hover:border-gold/40 hover:bg-gold/5"
              style={{ background: "#0c1220", border: "1px solid #1e2a42" }}
            >
              {cat.icon && <span className="text-3xl">{cat.icon}</span>}
              <span className="text-sm font-semibold text-white">{cat.name}</span>
              <span className="rounded-full px-2 py-0.5 text-xs" style={{ background: "rgba(245,158,11,0.12)", color: "#fbbf24" }}>
                {cat._count?.workers ?? 0} workers
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CategoriesSkeleton() {
  return (
    <section className="px-4 py-12" style={{ background: "#05080f" }}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 h-7 w-48 animate-pulse rounded-md" style={{ background: "#1e2a42" }} />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex flex-col items-center gap-2 rounded-xl p-5" style={{ background: "#0c1220", border: "1px solid #1e2a42" }} aria-hidden="true">
              <div className="h-10 w-10 animate-pulse rounded-full" style={{ background: "#1e2a42" }} />
              <div className="h-4 w-20 animate-pulse rounded" style={{ background: "#1e2a42" }} />
              <div className="h-3 w-14 animate-pulse rounded-full" style={{ background: "#1e2a42" }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
