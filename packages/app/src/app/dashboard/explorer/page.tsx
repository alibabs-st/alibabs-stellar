"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, MapPin, Star, Briefcase, Bell, Settings } from "lucide-react";

const CARD = { border: "1px solid #1e2a42", background: "#0c1220" };
const ICON_BOX = { background: "rgba(245,158,11,0.10)", borderRadius: "0.75rem", padding: "0.75rem" };

export default function ExplorerDashboard() {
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
            <h1 className="text-2xl font-bold text-white">Hey, {user.firstName} 👋</h1>
            <p className="text-sm mt-1" style={{ color: "rgba(251,191,36,0.5)" }}>Find the right skilled worker for your job</p>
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

        {/* Search bar */}
        <div className="relative mb-8">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "rgba(245,158,11,0.5)" }} />
          <input type="text" placeholder="Search for plumbers, electricians, designers…"
            className="w-full rounded-xl py-3.5 pl-11 pr-4 text-sm text-white outline-none transition"
            style={{ border: "1px solid #1e2a42", background: "#0c1220", caretColor: "#f59e0b" }}
            onFocus={e => { e.currentTarget.style.borderColor = "#f59e0b"; e.currentTarget.style.boxShadow = "0 0 0 2px rgba(245,158,11,0.15)"; }}
            onBlur={e => { e.currentTarget.style.borderColor = "#1e2a42"; e.currentTarget.style.boxShadow = "none"; }} />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[{ label: "Jobs Posted", value: "0" }, { label: "Active Hires", value: "0" }, { label: "Reviews Given", value: "0" }].map(({ label, value }) => (
            <div key={label} className="rounded-xl p-4 text-center" style={CARD}>
              <p className="text-2xl font-bold text-white">{value}</p>
              <p className="text-xs mt-1" style={{ color: "rgba(251,191,36,0.45)" }}>{label}</p>
            </div>
          ))}
        </div>

        {/* CTA cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { href: "/workers",   Icon: Search,   title: "Browse Workers",  desc: "Find skilled tradespeople near you" },
            { href: null,         Icon: MapPin,    title: "Set Location",    desc: "Get results near you" },
            { href: "/bookmarks", Icon: Star,      title: "Bookmarks",       desc: "Your saved workers" },
            { href: "/jobs/me",   Icon: Briefcase, title: "My Jobs",         desc: "Track your job posts" },
          ].map(({ href, Icon, title, desc }) => {
            const content = (
              <div className="flex items-center gap-4">
                <div style={ICON_BOX}><Icon size={22} style={{ color: "#f59e0b" }} /></div>
                <div>
                  <p className="font-semibold text-white">{title}</p>
                  <p className="text-xs mt-0.5" style={{ color: "rgba(251,191,36,0.45)" }}>{desc}</p>
                </div>
              </div>
            );
            return href ? (
              <Link key={title} href={href} className="group rounded-2xl p-6 transition-colors hover:border-[#f59e0b]" style={CARD}>
                {content}
              </Link>
            ) : (
              <div key={title} className="rounded-2xl p-6" style={CARD}>{content}</div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
