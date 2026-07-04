import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import WorkersViewToggle from "@/components/WorkersViewToggle";
import WorkersFilterPanel from "@/components/WorkersFilterPanel";
import type { Worker, Category, ApiResponse } from "@/types";

export const metadata: Metadata = {
  title: "Browse Workers | Alibabs",
  description: "Find skilled tradespeople and global freelancers — plumbers, electricians, developers, designers and more.",
};

const API = process.env.INTERNAL_API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api";

async function fetchWorkers(params: Record<string, string>) {
  const qs = new URLSearchParams(params).toString();
  const res = await fetch(`${API}/workers?${qs}`, { cache: "no-store" });
  if (!res.ok) return { data: [] as Worker[], meta: null };
  const json: ApiResponse<Worker[]> = await res.json();
  return { data: json.data, meta: json.meta ?? null };
}

async function fetchCategories(): Promise<Category[]> {
  const res = await fetch(`${API}/categories`, { cache: "force-cache" } as RequestInit);
  if (!res.ok) return [];
  const json: ApiResponse<Category[]> = await res.json();
  return json.data;
}

interface PageProps {
  searchParams: Promise<{
    category?: string;
    location?: string;
    search?: string;
    page?: string;
    minRating?: string;
    available?: string;
    listedSince?: string;
  }>;
}

export default async function WorkersPage({ searchParams }: PageProps) {
  const sp = await searchParams;
  const page = sp.page ?? "1";
  const params: Record<string, string> = { page, limit: "20" };
  if (sp.category) params.category = sp.category;
  if (sp.location) params.location = sp.location;
  if (sp.search) params.search = sp.search;
  if (sp.minRating) params.minRating = sp.minRating;
  if (sp.available) params.available = sp.available;
  if (sp.listedSince) params.listedSince = sp.listedSince;

  const [{ data: workers }, categories] = await Promise.all([
    fetchWorkers(params),
    fetchCategories(),
  ]);

  const hasFilters = Object.keys(params).some(k => k !== "page" && k !== "limit");

  return (
    <div className="min-h-screen" style={{ background: "#05080f" }}>
      <div className="mx-auto max-w-7xl px-4 py-10">
        {/* Horizontal filter bar */}
        <Suspense>
          <WorkersFilterPanel
            categories={categories}
            defaults={sp}
            hasFilters={hasFilters}
          />
        </Suspense>

        <div className="mb-8">
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm mb-3 transition-colors hover:text-white" style={{ color: "#a0b0cc" }}>
            <ArrowLeft size={14} /> Back to Home
          </Link>
          <h1 className="text-2xl font-bold text-white">Browse Workers</h1>
          <p className="mt-1 text-sm" style={{ color: "#a0b0cc" }}>
            {workers.length > 0
              ? `${workers.length} worker${workers.length !== 1 ? "s" : ""} found${hasFilters ? " matching your filters" : ""}`
              : hasFilters ? "No workers match your filters" : "Discover verified skilled workers"}
          </p>
        </div>
        <WorkersViewToggle workers={workers} hasFilters={hasFilters} />
      </div>
    </div>
  );
}
