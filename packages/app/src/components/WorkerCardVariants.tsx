'use client'

import Link from 'next/link'
import Image from 'next/image'
import { BadgeCheck, MapPin, Star } from 'lucide-react'
import type { Worker } from '@/types'
import BookmarkButton from './BookmarkButton'
import StarRating from './StarRating'
import { useCompare } from '@/context/CompareContext'

const GOLD = "#f59e0b"
const GOLD_GRAD = "linear-gradient(135deg,#fbbf24,#f59e0b)"
const CARD = "#0c1220"
const BORDER = "#1e2a42"
const T1 = "#eef2ff"
const T2 = "#a0b0cc"

function Avatar({ avatar, name, initials, size = 40 }: { avatar?: string | null; name: string; initials: string; size?: number }) {
  if (avatar) return <Image src={avatar} alt={name} width={size} height={size} className="rounded-full object-cover" style={{ width: size, height: size }} />;
  return (
    <div className="shrink-0 flex items-center justify-center rounded-full font-bold text-[#05080f]"
      style={{ width: size, height: size, background: GOLD_GRAD, fontSize: size * 0.28 }}>
      {initials}
    </div>
  );
}

type CardVariant = 'compact' | 'standard' | 'featured'
interface WorkerCardVariantProps { worker: Worker; variant?: CardVariant }

export function CompactWorkerCard({ worker }: WorkerCardVariantProps) {
  const { toggle, isSelected, isFull } = useCompare()
  const checked = isSelected(worker.id)
  const initials = worker.name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()

  return (
    <div className="relative group flex flex-col gap-2 rounded-lg border p-3 shadow-sm transition-all duration-200 hover:shadow-md"
      style={{ background: CARD, borderColor: BORDER }}>
      <label className="absolute top-2 right-2 flex items-center gap-1 cursor-pointer z-10" onClick={e => e.stopPropagation()}>
        <input type="checkbox" checked={checked} disabled={!checked && isFull} onChange={() => toggle(worker)}
          className="h-3 w-3 rounded cursor-pointer" style={{ accentColor: GOLD }} aria-label={`Compare ${worker.name}`} />
      </label>
      <Link href={`/workers/${worker.id}`} className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <Avatar avatar={worker.avatar} name={worker.name} initials={initials} size={40} />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1 font-semibold text-sm truncate" style={{ color: T1 }}>
              <span className="truncate">{worker.name}</span>
              {worker.isVerified && <BadgeCheck size={14} className="shrink-0" style={{ color: GOLD }} />}
            </div>
            <span className="text-xs" style={{ color: T2 }}>{worker.category.name}</span>
          </div>
          <BookmarkButton workerId={worker.id} />
        </div>
        {worker.averageRating != null && (
          <div className="flex items-center gap-1">
            <Star size={12} className="fill-yellow-400" style={{ color: "#facc15" }} />
            <span className="text-xs" style={{ color: T2 }}>{worker.averageRating.toFixed(1)} ({worker.reviewCount})</span>
          </div>
        )}
      </Link>
    </div>
  )
}

export function StandardWorkerCard({ worker }: WorkerCardVariantProps) {
  const { toggle, isSelected, isFull } = useCompare()
  const checked = isSelected(worker.id)
  const initials = worker.name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()

  return (
    <div className="relative group flex flex-col gap-4 rounded-xl border p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
      style={{ background: CARD, borderColor: BORDER }}>
      <label className="absolute top-3 right-3 flex items-center gap-1.5 cursor-pointer z-10" onClick={e => e.stopPropagation()}>
        <input type="checkbox" checked={checked} disabled={!checked && isFull} onChange={() => toggle(worker)}
          className="h-4 w-4 rounded cursor-pointer" style={{ accentColor: GOLD }} aria-label={`Compare ${worker.name}`} />
        <span className="text-xs select-none" style={{ color: T2 }}>Compare</span>
      </label>
      <Link href={`/workers/${worker.id}`} className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <Avatar avatar={worker.avatar} name={worker.name} initials={initials} size={56} />
          <div className="min-w-0 flex-1 pr-16">
            <div className="flex items-center gap-1.5 font-semibold truncate" style={{ color: T1 }}>
              <span className="truncate">{worker.name}</span>
              {worker.isVerified && <BadgeCheck size={16} className="shrink-0" style={{ color: GOLD }} aria-label="Verified" />}
            </div>
            <span className="mt-0.5 inline-block rounded-full px-2 py-0.5 text-xs font-medium" style={{ background: "rgba(245,158,11,0.12)", color: GOLD }}>
              {worker.category.name}
            </span>
          </div>
          <BookmarkButton workerId={worker.id} />
        </div>
        {worker.averageRating != null && (
          <div className="flex items-center gap-1.5">
            <StarRating rating={worker.averageRating} />
            <span className="text-xs" style={{ color: T2 }}>{worker.averageRating.toFixed(1)} ({worker.reviewCount})</span>
          </div>
        )}
        {worker.bio && <p className="text-sm line-clamp-2 leading-relaxed" style={{ color: T2 }}>{worker.bio}</p>}
        {worker.location && (
          <div className="flex items-center gap-1 text-xs" style={{ color: T2 }}>
            <MapPin size={12} /> {worker.location}
          </div>
        )}
        <div className="mt-auto pt-1">
          <span className="inline-block w-full rounded-md py-1.5 text-center text-sm font-semibold text-[#05080f] transition-all hover:brightness-110" style={{ background: GOLD_GRAD }}>
            View Profile
          </span>
        </div>
      </Link>
    </div>
  )
}

export function FeaturedWorkerCard({ worker }: WorkerCardVariantProps) {
  const initials = worker.name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()

  return (
    <Link href={`/workers/${worker.id}`}>
      <div className="relative group flex flex-col gap-4 rounded-2xl border-2 p-6 shadow-md transition-all duration-200 hover:shadow-xl"
        style={{ background: CARD, borderColor: GOLD, boxShadow: "0 0 20px rgba(245,158,11,0.15)" }}>
        {worker.isActive && (
          <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
            style={{ background: "rgba(16,185,129,0.12)", color: "#10b981" }}>
            <div className="h-2 w-2 rounded-full bg-emerald-500" /> Active
          </div>
        )}
        <div className="flex items-start gap-4">
          <Avatar avatar={worker.avatar} name={worker.name} initials={initials} size={80} />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold truncate" style={{ color: T1 }}>{worker.name}</h3>
              {worker.isVerified && <BadgeCheck size={20} className="shrink-0" style={{ color: GOLD }} aria-label="Verified" />}
            </div>
            <div className="mt-1 inline-block rounded-lg px-3 py-1 text-sm font-semibold text-[#05080f]" style={{ background: GOLD_GRAD }}>
              {worker.category.name}
            </div>
            {worker.averageRating != null && (
              <div className="mt-2 flex items-center gap-2">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} className={i < Math.round(worker.averageRating!) ? 'fill-yellow-400' : ''} style={{ color: i < Math.round(worker.averageRating!) ? "#facc15" : "#1e2a42" }} />
                  ))}
                </div>
                <span className="text-sm font-semibold" style={{ color: T1 }}>{worker.averageRating.toFixed(1)} ({worker.reviewCount})</span>
              </div>
            )}
          </div>
        </div>
        {worker.bio && <p className="text-sm line-clamp-3 leading-relaxed" style={{ color: T2 }}>{worker.bio}</p>}
        {worker.location && (
          <div className="flex items-center gap-2 text-sm" style={{ color: T2 }}>
            <MapPin size={16} className="shrink-0" /> {worker.location}
          </div>
        )}
        <div className="mt-2 pt-4" style={{ borderTop: "1px solid #1e2a42" }}>
          <span className="inline-block w-full rounded-lg py-2.5 text-center text-sm font-semibold text-[#05080f] transition-all hover:brightness-110" style={{ background: GOLD_GRAD }}>
            View Full Profile
          </span>
        </div>
      </div>
    </Link>
  )
}
