"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Star, Eye, MessageSquare, Bell, Settings, TrendingUp } from "lucide-react";

const CARD = { border: "1px solid #1e2a42", background: "#0c1220" };

export default function WorkerDashboard() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) router.push("/auth/login");
  }, [user, isLoading, router]);

  if (isLoading || !user) return null;

  return (
    <div className="min-h-screen" style={{ background: "#05080f" }}>
      <div className="mx-auto max-w-7xl px-4 py-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Your Workshop, {user.firstName} 🔧</h1>
            <p className="text-sm mt-1" style={{ color: "rgba(251,191,36,0.5)" }}>Manage your listings and grow your business</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="rounded-full p-2 transition" style={{ border: "1px solid #1e2a42", color: "#f59e0b" }}>
              <Bell size={18} />
            </button>
            <button className="rounded-full p-2 transition" style={{ border: "1px solid #1e2a42", color: "#f59e0b" }}>
              <Settings size={18} />
            </button>
            {user.avatar && (
              <Image src={user.avatar} alt="avatar" width={36} height={36}
                className="rounded-full w-9 h-9 object-cover"
                style={{ outline: "2px solid rgba(245,158,11,0.4)", outlineOffset: "1px" }} />
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[
            { label: "Profile Views", value: "0", icon: Eye },
            { label: "Listings",      value: "0", icon: Star },
            { label: "Messages",      value: "0", icon: MessageSquare },
            { label: "Rating",        value: "—", icon: TrendingUp },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="rounded-xl p-4 text-center" style={CARD}>
              <Icon size={18} className="mx-auto mb-1.5" style={{ color: "rgba(245,158,11,0.5)" }} />
              <p className="text-2xl font-bold text-white">{value}</p>
              <p className="text-xs mt-1" style={{ color: "rgba(251,191,36,0.45)" }}>{label}</p>
            </div>
          ))}
        </div>

        {/* Create listing CTA */}
        <div className="rounded-2xl p-8 text-center mb-6"
          style={{ border: "2px dashed rgba(245,158,11,0.3)", background: "rgba(245,158,11,0.04)" }}>
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full"
            style={{ background: "rgba(245,158,11,0.10)" }}>
            <Plus size={24} style={{ color: "#f59e0b" }} />
          </div>
          <h2 className="text-lg font-semibold text-white mb-1">Create your first listing</h2>
          <p className="text-sm mb-4" style={{ color: "rgba(251,191,36,0.5)" }}>Showcase your skills and start getting hired</p>
          <Link href="/workers/new"
            className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-[#05080f] transition-all hover:brightness-110"
            style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)" }}>
            <Plus size={16} /> Add Skill Listing
          </Link>
        </div>

        {/* Tips */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { title: "Complete your profile", desc: "Add a bio, location and contact details to attract more clients." },
            { title: "Upload portfolio",       desc: "Show your previous work. Photos increase trust by 60%." },
            { title: "Connect your wallet",    desc: "Accept Stellar payments and build on-chain reputation." },
          ].map(({ title, desc }) => (
            <div key={title} className="rounded-xl p-5" style={CARD}>
              <p className="font-semibold text-white text-sm mb-1">{title}</p>
              <p className="text-xs" style={{ color: "rgba(251,191,36,0.45)" }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
