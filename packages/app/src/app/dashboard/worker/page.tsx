"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Star, Eye, MessageSquare, Bell, Settings, TrendingUp } from "lucide-react";

export default function WorkerDashboard() {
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
              Your Workshop, {user.firstName} 🔧
            </h1>
            <p className="text-blue-200/60 text-sm mt-1">Manage your listings and grow your business</p>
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

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[
            { label: "Profile Views", value: "0", icon: Eye },
            { label: "Listings", value: "0", icon: Star },
            { label: "Messages", value: "0", icon: MessageSquare },
            { label: "Rating", value: "—", icon: TrendingUp },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="rounded-xl border border-blue-900/50 bg-[#0d1f3c]/60 p-4 text-center">
              <Icon size={18} className="mx-auto mb-1.5 text-blue-400/60" />
              <p className="text-2xl font-bold text-white">{value}</p>
              <p className="text-xs text-blue-200/50 mt-1">{label}</p>
            </div>
          ))}
        </div>

        {/* Create listing CTA */}
        <div className="rounded-2xl border border-dashed border-blue-700/60 bg-blue-500/5 p-8 text-center mb-6">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-500/10">
            <Plus size={24} className="text-blue-400" />
          </div>
          <h2 className="text-lg font-semibold text-white mb-1">Create your first listing</h2>
          <p className="text-sm text-blue-200/50 mb-4">Showcase your skills and start getting hired</p>
          <Link
            href="/workers/new"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-400 transition shadow-lg shadow-blue-500/20"
          >
            <Plus size={16} /> Add Skill Listing
          </Link>
        </div>

        {/* Tips */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { title: "Complete your profile", desc: "Add a bio, location and contact details to attract more clients." },
            { title: "Upload portfolio", desc: "Show your previous work. Photos increase trust by 60%." },
            { title: "Connect your wallet", desc: "Accept Stellar payments and build on-chain reputation." },
          ].map(({ title, desc }) => (
            <div key={title} className="rounded-xl border border-blue-900/50 bg-[#0d1f3c]/60 p-5">
              <p className="font-semibold text-white text-sm mb-1">{title}</p>
              <p className="text-xs text-blue-200/50">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
