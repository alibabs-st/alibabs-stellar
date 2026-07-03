"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Search, Briefcase, ArrowRight, ChevronLeft } from "lucide-react";

const API = process.env.NEXT_PUBLIC_API_URL ?? "/api";

const GOLD = "linear-gradient(135deg,#fbbf24,#f59e0b)";

export default function OnboardingPage() {
  const router = useRouter();
  const { user, token } = useAuth();
  const [step, setStep] = useState<"role" | "done">("role");
  const [role, setRole] = useState<"user" | "curator" | null>(null);
  const [saving, setSaving] = useState(false);

  async function finish() {
    if (!role) return;
    setSaving(true);
    try {
      await fetch(`${API}/users/me/onboarding`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ onboardingCompleted: true }),
      });
    } catch {
      // non-fatal
    } finally {
      setSaving(false);
      router.push(role === "curator" ? "/dashboard/worker" : "/workers");
    }
  }

  if (!user) return null;

  return (
    <main
      className="flex min-h-screen items-center justify-center px-4 py-16 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #1a0f00 0%, #2d1a00 40%, #0a0600 100%)" }}
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0" style={{
        background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(251,191,36,0.1) 0%, transparent 70%)"
      }} />

      <div className="relative w-full max-w-md">
        {/* Card */}
        <div className="rounded-2xl p-8 shadow-2xl" style={{ background: "#0c1220", border: "1px solid #1e2a42" }}>

          {/* Progress bar */}
          <div className="flex gap-2 mb-8">
            {["role"].map((s, i) => (
              <div key={i} className="h-1 flex-1 rounded-full" style={{
                background: step === s ? "linear-gradient(90deg,#fbbf24,#f59e0b)" : "#1e2a42"
              }} />
            ))}
          </div>

          <h1 className="text-2xl font-black text-white mb-1">
            Welcome, {user.firstName}! 👋
          </h1>
          <p className="text-sm mb-8" style={{ color: "#a0b0cc" }}>
            How are you planning to use Alibabs?
          </p>

          {/* Role cards */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            <button
              onClick={() => setRole("user")}
              className="flex flex-col items-center gap-3 rounded-2xl p-6 text-left transition-all"
              style={{
                background: role === "user" ? "rgba(251,191,36,0.1)" : "#05080f",
                border: role === "user" ? "2px solid #fbbf24" : "2px solid #1e2a42",
              }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl"
                style={{ background: role === "user" ? "rgba(251,191,36,0.2)" : "#0c1220" }}>
                <Search size={22} style={{ color: "#fbbf24" }} />
              </div>
              <div>
                <p className="font-bold text-white text-sm">I'm hiring</p>
                <p className="text-xs mt-0.5" style={{ color: "#a0b0cc" }}>Find skilled workers & freelancers</p>
              </div>
            </button>

            <button
              onClick={() => setRole("curator")}
              className="flex flex-col items-center gap-3 rounded-2xl p-6 text-left transition-all"
              style={{
                background: role === "curator" ? "rgba(251,191,36,0.1)" : "#05080f",
                border: role === "curator" ? "2px solid #fbbf24" : "2px solid #1e2a42",
              }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl"
                style={{ background: role === "curator" ? "rgba(251,191,36,0.2)" : "#0c1220" }}>
                <Briefcase size={22} style={{ color: "#fbbf24" }} />
              </div>
              <div>
                <p className="font-bold text-white text-sm">I'm working</p>
                <p className="text-xs mt-0.5" style={{ color: "#a0b0cc" }}>List my skills and get hired</p>
              </div>
            </button>
          </div>

          <button
            onClick={finish}
            disabled={!role || saving}
            className="w-full flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-[#05080f] transition-all hover:brightness-110 disabled:opacity-40"
            style={{ background: GOLD }}
          >
            {saving ? "Setting up…" : "Get started"}
            {!saving && <ArrowRight size={16} />}
          </button>

          <p className="mt-4 text-center text-xs" style={{ color: "#5a6e8a" }}>
            You can change this anytime from your settings
          </p>
        </div>
      </div>
    </main>
  );
}
