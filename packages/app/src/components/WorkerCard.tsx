"use client";

import Link from "next/link";
import Image from "next/image";
import { BadgeCheck, MapPin, Zap } from "lucide-react";
import type { Worker } from "@/types";
import BookmarkButton from "./BookmarkButton";
import StarRating from "./StarRating";
import { useCompare } from "@/context/CompareContext";

const GOLD = "#f59e0b";
const GOLD_GRADIENT = "linear-gradient(135deg,#fbbf24,#f59e0b)";
const GOLD_MUTED_BG = "rgba(245,158,11,0.10)";
const CARD_BG = "#0c1220";
const CARD_BORDER = "#1e2a42";
const TEXT_PRIMARY = "#eef2ff";
const TEXT_SECONDARY = "#a0b0cc";

interface WorkerCardProps {
  worker: Worker;
  variant?: "standard" | "compact" | "featured";
}

function Avatar({ avatar, name, initials, size = 56 }: { avatar?: string | null; name: string; initials: string; size?: number }) {
  if (avatar) return <Image src={avatar} alt={name} width={size} height={size} className="rounded-full object-cover" style={{ width: size, height: size }} />;
  return (
    <div
      className="shrink-0 flex items-center justify-center rounded-full font-bold text-[#05080f]"
      style={{ width: size, height: size, background: GOLD_GRADIENT, fontSize: size * 0.3 }}
    >
      {initials}
    </div>
  );
}

export default function WorkerCard({ worker, variant = "standard" }: WorkerCardProps) {
  const { toggle, isSelected, isFull } = useCompare();
  const checked = isSelected(worker.id);
  const initials = worker.name.split(" ").map(n => n[0]).slice(0, 2).join("").toUpperCase();

  // ── Compact ──────────────────────────────────────────────────────────────
  if (variant === "compact") {
    return (
      <Link href={`/workers/${worker.id}`}>
        <div className="relative group flex items-center gap-3 rounded-lg border p-3 shadow-sm transition-all duration-200 hover:shadow-md"
          style={{ background: CARD_BG, borderColor: CARD_BORDER }}>
          <Avatar avatar={worker.avatar} name={worker.name} initials={initials} size={40} />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1 font-semibold truncate text-sm" style={{ color: TEXT_PRIMARY }}>
              <span className="truncate">{worker.name}</span>
              {worker.isVerified && <BadgeCheck size={14} className="shrink-0" style={{ color: GOLD }} />}
            </div>
            <span className="text-xs" style={{ color: TEXT_SECONDARY }}>{worker.category.name}</span>
          </div>
          {worker.averageRating != null && (
            <div className="flex items-center gap-0.5 shrink-0">
              <StarRating rating={worker.averageRating} size="sm" />
              <span className="text-xs" style={{ color: TEXT_SECONDARY }}>{worker.averageRating.toFixed(1)}</span>
            </div>
          )}
        </div>
      </Link>
    );
  }

  // ── Featured ─────────────────────────────────────────────────────────────
  if (variant === "featured") {
    return (
      <div className="relative group flex flex-col gap-4 rounded-xl border-2 p-6 shadow-md transition-all duration-200 hover:shadow-lg"
        style={{ background: CARD_BG, borderColor: GOLD, boxShadow: "0 0 20px rgba(245,158,11,0.15)" }}>
        <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold text-[#05080f]"
          style={{ background: GOLD_GRADIENT }}>
          <Zap size={12} /> Featured
        </div>
        <label className="absolute bottom-3 right-3 flex items-center gap-1.5 cursor-pointer z-10" onClick={e => e.stopPropagation()}>
          <input type="checkbox" checked={checked} disabled={!checked && isFull} onChange={() => toggle(worker)}
            className="h-4 w-4 rounded cursor-pointer" style={{ accentColor: GOLD }} aria-label={`Compare ${worker.name}`} />
          <span className="text-xs select-none" style={{ color: TEXT_SECONDARY }}>Compare</span>
        </label>
        <Link href={`/workers/${worker.id}`} className="flex flex-col gap-4">
          <div className="flex items-start gap-4">
            <Avatar avatar={worker.avatar} name={worker.name} initials={initials} size={64} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 font-bold text-lg truncate" style={{ color: TEXT_PRIMARY }}>
                <span className="truncate">{worker.name}</span>
                {worker.isVerified && <BadgeCheck size={18} className="shrink-0" style={{ color: GOLD }} />}
              </div>
              <span className="mt-1 inline-block rounded-full px-3 py-1 text-sm font-semibold text-[#05080f]" style={{ background: GOLD_GRADIENT }}>
                {worker.category.name}
              </span>
            </div>
          </div>
          {worker.averageRating != null && (
            <div className="flex items-center gap-2 rounded-lg p-3" style={{ background: "#0f1628" }}>
              <StarRating rating={worker.averageRating} />
              <span className="font-semibold" style={{ color: TEXT_PRIMARY }}>{worker.averageRating.toFixed(1)}</span>
              <span className="text-sm" style={{ color: TEXT_SECONDARY }}>({worker.reviewCount} reviews)</span>
            </div>
          )}
          {worker.bio && <p className="text-sm line-clamp-2 leading-relaxed" style={{ color: TEXT_SECONDARY }}>{worker.bio}</p>}
          {worker.location && (
            <div className="flex items-center gap-2 text-sm" style={{ color: TEXT_SECONDARY }}>
              <MapPin size={14} className="shrink-0" /> {worker.location}
            </div>
          )}
          <div className="mt-auto pt-2">
            <span className="inline-block w-full rounded-lg py-2.5 text-center text-sm font-semibold text-[#05080f] transition-all hover:brightness-110" style={{ background: GOLD_GRADIENT }}>
              View Profile
            </span>
          </div>
        </Link>
      </div>
    );
  }

  // ── Standard (default) ────────────────────────────────────────────────────
  return (
    <div className="relative group flex flex-col gap-4 rounded-xl border p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
      style={{ background: CARD_BG, borderColor: CARD_BORDER }}>
      <label className="absolute top-3 right-3 flex items-center gap-1.5 cursor-pointer z-10" onClick={e => e.stopPropagation()}>
        <input type="checkbox" checked={checked} disabled={!checked && isFull} onChange={() => toggle(worker)}
          className="h-4 w-4 rounded cursor-pointer" style={{ accentColor: GOLD }} aria-label={`Compare ${worker.name}`} />
        <span className="text-xs select-none" style={{ color: TEXT_SECONDARY }}>Compare</span>
      </label>

      <Link href={`/workers/${worker.id}`} className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <Avatar avatar={worker.avatar} name={worker.name} initials={initials} size={56} />
          <div className="min-w-0 flex-1 pr-16">
            <div className="flex items-center gap-1.5 font-semibold truncate" style={{ color: TEXT_PRIMARY }}>
              <span className="truncate">{worker.name}</span>
              {worker.isVerified && <BadgeCheck size={16} className="shrink-0" style={{ color: GOLD }} />}
            </div>
            <span className="mt-0.5 inline-block rounded-full px-2 py-0.5 text-xs font-medium text-[#05080f]"
              style={{ background: GOLD_MUTED_BG, color: GOLD }}>
              {worker.category.name}
            </span>
          </div>
          <BookmarkButton workerId={worker.id} />
        </div>

        {worker.averageRating != null && (
          <div className="flex items-center gap-1.5">
            <StarRating rating={worker.averageRating} />
            <span className="text-xs" style={{ color: TEXT_SECONDARY }}>
              {worker.averageRating.toFixed(1)} ({worker.reviewCount})
            </span>
          </div>
        )}

        {worker.bio && <p className="text-sm line-clamp-2 leading-relaxed" style={{ color: TEXT_SECONDARY }}>{worker.bio}</p>}

        {worker.location && (
          <div className="flex items-center gap-1 text-xs" style={{ color: TEXT_SECONDARY }}>
            <MapPin size={12} /> {worker.location}
          </div>
        )}

        <div className="mt-auto pt-1">
          <span className="inline-block w-full rounded-md py-1.5 text-center text-sm font-semibold text-[#05080f] transition-all hover:brightness-110" style={{ background: GOLD_GRADIENT }}>
            View Profile
          </span>
        </div>
      </Link>
    </div>
  );
}
