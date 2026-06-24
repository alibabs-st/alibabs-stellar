"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, MapPin, Star, Briefcase, Bell, Settings } from "lucide-react";

export default function ExplorerDashboard() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) router.push("/auth/login");
  }, [user, isLoading, router]);

  if (isLoading || !user) return null;

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Hey, {user.firstName} 👋
            </h1>
            <p className="text-blue-200/60 text-sm mt-1">Find the right skilled worker for your job</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="rounded-full border border-blue-900/50 p-2 text-blue-300 hover:bg-blue-800/40 transition">
              <Bell size={18} />
            </button>
            <button className="rounded-full border border-blue-900/50 p-2 text-blue-300 hover:bg-blue-800/40 transition">
              <Settings size={18} />
            </button>
            {user.avatar && (
              <Image src={user.avatar} alt="avatar" width={36} height={36} className="rounded-full w-9 h-9 object-cover ring-2 ring-blue-500/40" />
            )}
          </div>
        </div>

        {/* Search bar */}
        <div className="relative mb-8">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-400/60" />
          <input
            type="text"
            placeholder="Search for plumbers, electricians, designers…"
            className="w-full rounded-xl border border-blue-800/60 bg-blue-950/50 py-3.5 pl-11 pr-4 text-sm text-white placeholder-blue-400/40 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 transition"
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: "Jobs Posted", value: "0" },
            { label: "Active Hires", value: "0" },
            { label: "Reviews Given", value: "0" },
          ].map(({ label, value }) => (
            <div key={label} className="rounded-xl border border-blue-900/50 bg-[#0d1f3c]/60 p-4 text-center">
              <p className="text-2xl font-bold text-white">{value}</p>
              <p className="text-xs text-blue-200/50 mt-1">{label}</p>
            </div>
          ))}
        </div>

        {/* CTA cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link href="/workers" className="group rounded-2xl border border-blue-900/50 bg-[#0d1f3c]/60 p-6 hover:border-blue-700 transition">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-blue-500/10 p-3">
                <Search size={22} className="text-blue-400" />
              </div>
              <div>
                <p className="font-semibold text-white">Browse Workers</p>
                <p className="text-xs text-blue-200/50 mt-0.5">Find skilled tradespeople near you</p>
              </div>
            </div>
          </Link>

          <div className="rounded-2xl border border-blue-900/50 bg-[#0d1f3c]/60 p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-blue-500/10 p-3">
                <MapPin size={22} className="text-blue-400" />
              </div>
              <div>
                <p className="font-semibold text-white">Set Location</p>
                <p className="text-xs text-blue-200/50 mt-0.5">Get results near you</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-blue-900/50 bg-[#0d1f3c]/60 p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-blue-500/10 p-3">
                <Star size={22} className="text-blue-400" />
              </div>
              <div>
                <p className="font-semibold text-white">Bookmarks</p>
                <p className="text-xs text-blue-200/50 mt-0.5">Your saved workers</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-blue-900/50 bg-[#0d1f3c]/60 p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-blue-500/10 p-3">
                <Briefcase size={22} className="text-blue-400" />
              </div>
              <div>
                <p className="font-semibold text-white">My Jobs</p>
                <p className="text-xs text-blue-200/50 mt-0.5">Track your job posts</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
