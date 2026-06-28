import Link from "next/link";
import { Search, Bookmark, Star, Users, Wallet } from "lucide-react";

type Variant = "no-workers" | "no-bookmarks" | "no-reviews" | "no-search-results" | "no-transactions";

interface EmptyStateProps {
  variant: Variant;
  ctaHref?: string;
  ctaText?: string;
}

const ICON_COLOR = { color: "rgba(245,158,11,0.5)" };

const config: Record<Variant, { icon: React.ReactNode; title: string; description: string; cta: string; defaultHref: string }> = {
  "no-workers":        { icon: <Users size={48} style={ICON_COLOR} />,    title: "No workers listed yet",    description: "Be the first to add a skilled worker to the community.", cta: "Add a Worker",  defaultHref: "/dashboard/workers/new" },
  "no-bookmarks":      { icon: <Bookmark size={48} style={ICON_COLOR} />, title: "No saved workers yet",     description: "Bookmark workers you like to find them quickly later.",  cta: "Browse Workers",defaultHref: "/workers" },
  "no-reviews":        { icon: <Star size={48} style={ICON_COLOR} />,     title: "No reviews yet",           description: "Be the first to share your experience with this worker.", cta: "Write a Review",defaultHref: "#review-form" },
  "no-search-results": { icon: <Search size={48} style={ICON_COLOR} />,   title: "No results found",         description: "Try different keywords, a broader location, or remove some filters.", cta: "Clear Filters", defaultHref: "/workers" },
  "no-transactions":   { icon: <Wallet size={48} style={ICON_COLOR} />,   title: "No transaction history",   description: "Your tips and payments will appear here.", cta: "Send a Tip", defaultHref: "/workers" },
};

export default function EmptyState({ variant, ctaHref, ctaText }: EmptyStateProps) {
  const { icon, title, description, cta, defaultHref } = config[variant];
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-[#1e2a42] bg-[#0c1220] py-16 px-6 text-center shadow-sm">
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full" style={{ background: "rgba(245,158,11,0.08)" }}>
        {icon}
      </div>
      <p className="text-xl font-semibold text-[#eef2ff]">{title}</p>
      <p className="mt-2 max-w-sm text-sm text-[#a0b0cc]">{description}</p>
      <Link
        href={ctaHref ?? defaultHref}
        className="mt-6 rounded-lg px-6 py-2.5 text-sm font-semibold text-[#05080f] transition-all hover:brightness-110"
        style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)" }}
      >
        {ctaText ?? cta}
      </Link>
    </div>
  );
}
