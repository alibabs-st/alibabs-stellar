import type { Metadata } from "next";
import Link from "next/link";
import type { Worker, Category, ApiResponse } from "@/types";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Find Freelancers | Alibabs",
  description: "Hire remote developers, designers, writers, marketers and more from around the world.",
};

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api";

async function fetchFreelancers(params: Record<string, string>) {
  try {
    const qs = new URLSearchParams({ ...params, workMode: "remote" }).toString();
    const res = await fetch(`${API}/workers?${qs}`, { cache: "no-store" });
    if (!res.ok) return [] as Worker[];
    const json: ApiResponse<Worker[]> = await res.json();
    return json.data;
  } catch {
    return [] as Worker[];
  }
}

async function fetchRemoteCategories(): Promise<Category[]> {
  try {
    const res = await fetch(`${API}/categories`, { cache: "force-cache" } as RequestInit);
    if (!res.ok) return [];
    const json: ApiResponse<Category[]> = await res.json();
    return json.data;
  } catch {
    return [];
  }
}

interface PageProps {
  searchParams: Promise<{ category?: string; search?: string; minRating?: string; page?: string }>
}

export default async function FreelancePage({ searchParams }: PageProps) {
  const sp = await searchParams;
  const params: Record<string, string> = { limit: "20", page: sp.page ?? "1" };
  if (sp.category) params.category = sp.category;
  if (sp.search) params.search = sp.search;
  if (sp.minRating) params.minRating = sp.minRating;

  const [freelancers, categories] = await Promise.all([
    fetchFreelancers(params),
    fetchRemoteCategories(),
  ]);

  const REMOTE_CATEGORY_NAMES = [
    "Software Development", "Design & Creative", "Writing & Content",
    "Digital Marketing", "Data & Analytics", "Video & Animation", "Translation & Localization",
  ];
  const remoteCategories = categories.filter(c => REMOTE_CATEGORY_NAMES.includes(c.name));

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50">
        {/* Hero */}
        <div className="bg-gradient-to-br from-gold-dark to-crimson px-4 py-16 text-center text-white">
          <h1 className="text-4xl font-bold tracking-tight">Global Freelance Marketplace</h1>
          <p className="mt-3 text-lg text-blue-100">
            Hire talented freelancers from anywhere in the world, paid on Stellar
          </p>
          <form method="GET" className="mx-auto mt-8 flex max-w-xl gap-2">
            <input
              name="search"
              defaultValue={sp.search ?? ""}
              placeholder="Search by skill or name…"
              className="flex-1 rounded-lg px-4 py-3 text-gray-900 outline-none shadow"
            />
            <button type="submit" className="rounded-lg bg-white px-6 py-3 font-semibold text-gold shadow hover:bg-gold-muted transition-colors">
              Search
            </button>
          </form>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-10">
          {/* Category pills */}
          <div className="mb-8 flex flex-wrap gap-2">
            <Link
              href="/freelance"
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${!sp.category ? "bg-gold text-white border-gold" : "bg-white text-gray-600 hover:border-gold/50"}`}
            >
              All
            </Link>
            {remoteCategories.map(c => (
              <Link
                key={c.id}
                href={`/freelance?category=${c.id}`}
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${sp.category === c.id ? "bg-gold text-white border-gold" : "bg-white text-gray-600 hover:border-gold/50"}`}
              >
                {c.icon} {c.name}
              </Link>
            ))}
          </div>

          {/* CTA for workers */}
          <div className="mb-8 flex items-center justify-between rounded-xl border border-gold/20 bg-gold-muted px-5 py-4">
            <div>
              <p className="font-semibold text-gold">Offer your services globally</p>
              <p className="text-sm text-gold/70">Create a freelancer profile and get hired from anywhere</p>
            </div>
            <Link
              href="/freelance/register"
              className="rounded-lg bg-gold px-5 py-2.5 text-sm font-semibold text-surface-base hover:bg-gold-dark transition-colors whitespace-nowrap"
            >
              Become a Freelancer
            </Link>
          </div>

          {/* Results */}
          {freelancers.length === 0 ? (
            <div className="py-24 text-center text-gray-400">
              <p className="text-lg font-medium">No freelancers found</p>
              <p className="mt-1 text-sm">Try a different search or category</p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {freelancers.map(w => (
                <Link
                  key={w.id}
                  href={`/workers/${w.id}`}
                  className="group rounded-xl border bg-white p-5 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-3">
                    {w.avatar ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={w.avatar} alt={w.name} className="h-12 w-12 rounded-full object-cover" />
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-muted text-gold font-bold text-lg">
                        {w.name.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-gray-900 group-hover:text-gold transition-colors">{w.name}</p>
                      <p className="truncate text-xs text-gray-500">{w.category.name}</p>
                    </div>
                  </div>
                  {w.bio && <p className="mt-3 line-clamp-2 text-sm text-gray-500">{w.bio}</p>}
                  <div className="mt-3 flex items-center justify-between text-xs text-gray-400">
                    {w.isVerified && <span className="text-gold font-medium">✓ Verified</span>}
                    {w.averageRating != null && (
                      <span className="ml-auto">★ {w.averageRating.toFixed(1)}</span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
