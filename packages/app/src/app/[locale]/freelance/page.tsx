import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, BadgeCheck } from "lucide-react";
import type { Worker, Category, ApiResponse } from "@/types";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Find Freelancers | Alibabs",
  description: "Hire remote developers, designers, writers, marketers and more from around the world.",
};

const API = process.env.INTERNAL_API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api";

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
  searchParams: Promise<{ category?: string; search?: string; page?: string }>
}

const REMOTE_CATEGORY_NAMES = [
  "Software Development", "Design & Creative", "Writing & Content",
  "Digital Marketing", "Data & Analytics", "Video & Animation", "Translation & Localization",
];

export default async function FreelancePage({ searchParams }: PageProps) {
  const sp = await searchParams;
  const params: Record<string, string> = { limit: "20", page: sp.page ?? "1" };
  if (sp.category) params.category = sp.category;
  if (sp.search) params.search = sp.search;

  const [freelancers, categories] = await Promise.all([
    fetchFreelancers(params),
    fetchRemoteCategories(),
  ]);

  const remoteCategories = categories.filter(c => REMOTE_CATEGORY_NAMES.includes(c.name));

  return (
    <>
      <Navbar />
      <main style={{ background: "#05080f", minHeight: "100vh" }}>

        {/* Hero */}
        <section
          className="relative px-4 py-20 text-center overflow-hidden"
          style={{ background: "linear-gradient(135deg, #1a0f00 0%, #2d1a00 40%, #0a0600 100%)" }}
        >
          <div className="pointer-events-none absolute inset-0" style={{
            background: "radial-gradient(ellipse 70% 60% at 50% 40%, rgba(251,191,36,0.12) 0%, transparent 80%)"
          }} />
          <div className="relative mx-auto max-w-3xl">
            <Link href="/" className="inline-flex items-center gap-1.5 text-sm mb-6 transition-colors hover:text-white" style={{ color: "#a0b0cc" }}>
              <ArrowLeft size={14} /> Back to Home
            </Link>
            <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
              Global Freelance <span style={{ color: "#fbbf24" }}>Marketplace</span>
            </h1>
            <p className="mt-4 text-lg" style={{ color: "rgba(251,191,36,0.65)" }}>
              Hire talented remote freelancers from anywhere — paid instantly on Stellar
            </p>
            <form method="GET" className="mx-auto mt-8 flex max-w-xl gap-2">
              <input
                name="search"
                defaultValue={sp.search ?? ""}
                placeholder="Search by skill or name…"
                className="flex-1 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(251,191,36,0.3)",
                  color: "white",
                }}
              />
              <button
                type="submit"
                className="rounded-xl px-6 py-3 text-sm font-semibold text-[#05080f] transition-all hover:brightness-110"
                style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)" }}
              >
                Search
              </button>
            </form>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 py-10">

          {/* Category pills */}
          <div className="mb-8 flex flex-wrap gap-2">
            <Link href="/freelance"
              className="rounded-full px-4 py-1.5 text-xs font-semibold transition-all"
              style={!sp.category
                ? { background: "linear-gradient(135deg,#fbbf24,#f59e0b)", color: "#05080f" }
                : { background: "#0c1220", border: "1px solid #1e2a42", color: "#a0b0cc" }}>
              All
            </Link>
            {remoteCategories.map(c => (
              <Link key={c.id} href={`/freelance?category=${c.id}`}
                className="rounded-full px-4 py-1.5 text-xs font-semibold transition-all"
                style={sp.category === c.id
                  ? { background: "linear-gradient(135deg,#fbbf24,#f59e0b)", color: "#05080f" }
                  : { background: "#0c1220", border: "1px solid #1e2a42", color: "#a0b0cc" }}>
                {c.icon} {c.name}
              </Link>
            ))}
          </div>

          {/* CTA banner */}
          <div className="mb-8 flex items-center justify-between rounded-2xl px-6 py-5"
            style={{ background: "rgba(251,191,36,0.08)", border: "1px solid rgba(251,191,36,0.2)" }}>
            <div>
              <p className="font-semibold text-white">Offer your services globally</p>
              <p className="text-sm mt-0.5" style={{ color: "#a0b0cc" }}>
                Create a freelancer profile and get hired from anywhere — 0% fees
              </p>
            </div>
            <Link href="/freelance/register"
              className="rounded-xl px-5 py-2.5 text-sm font-semibold text-[#05080f] transition-all hover:brightness-110 whitespace-nowrap"
              style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)" }}>
              Become a Freelancer
            </Link>
          </div>

          {/* Results */}
          {freelancers.length === 0 ? (
            <div className="py-24 text-center">
              <p className="text-lg font-medium text-white">No freelancers found</p>
              <p className="mt-1 text-sm" style={{ color: "#a0b0cc" }}>Try a different search or category</p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {freelancers.map(w => (
                <Link key={w.id} href={`/workers/${w.id}`}
                  className="group flex flex-col gap-4 rounded-xl p-5 transition-all hover:-translate-y-1 hover:border-[#2d1f00]"
                  style={{ background: "#0c1220", border: "1px solid #1e2a42" }}>
                  <div className="flex items-center gap-3">
                    {w.avatar ? (
                      <Image src={w.avatar} alt={w.name} width={48} height={48}
                        className="rounded-full object-cover shrink-0" unoptimized />
                    ) : (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-bold text-lg text-[#05080f]"
                        style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)" }}>
                        {w.name.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1">
                        <p className="truncate font-semibold text-white group-hover:text-[#fbbf24] transition-colors">{w.name}</p>
                        {w.isVerified && <BadgeCheck size={14} className="shrink-0" style={{ color: "#fbbf24" }} />}
                      </div>
                      <p className="truncate text-xs mt-0.5" style={{ color: "#a0b0cc" }}>{w.category.name}</p>
                    </div>
                  </div>
                  {w.bio && (
                    <p className="text-sm line-clamp-2 leading-relaxed" style={{ color: "#a0b0cc" }}>{w.bio}</p>
                  )}
                  <div className="mt-auto flex items-center justify-between text-xs">
                    {w.hourlyRate && (
                      <span style={{ color: "#fbbf24" }} className="font-semibold">
                        ₦{w.hourlyRate.toLocaleString()}/hr
                      </span>
                    )}
                    {w.averageRating != null && (
                      <span style={{ color: "#a0b0cc" }}>★ {w.averageRating.toFixed(1)}</span>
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
