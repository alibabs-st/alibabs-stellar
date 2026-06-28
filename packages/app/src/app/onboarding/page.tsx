"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";
import { Camera, Briefcase, Search } from "lucide-react";

const AVATARS = [
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&h=200&fit=crop",
];

const API = process.env.NEXT_PUBLIC_API_URL ?? "/api";

export default function OnboardingPage() {
  const router = useRouter();
  const { user, token, login } = useAuth();
  const [step, setStep] = useState<"photo" | "role">("photo");
  const [photo, setPhoto] = useState<string | null>(null);
  const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0]);
  const [role, setRole] = useState<"user" | "curator" | null>(null);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPhoto(url);
  }

  const chosenPhoto = photo ?? selectedAvatar;

  async function finish() {
    if (!role) return;
    setSaving(true);
    try {
      // Mark onboarding complete
      await fetch(`${API}/users/me/onboarding`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ onboardingCompleted: true, avatar: chosenPhoto }),
      });
    } catch {
      // Non-fatal — still proceed
    } finally {
      setSaving(false);
      router.push(role === "curator" ? "/dashboard/worker" : "/dashboard/explorer");
    }
  }

  if (!user) return null;

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-16">
      <div className="w-full max-w-lg">
        <div className="rounded-2xl border border-gold/20 bg-[#0f0a00]/90 backdrop-blur p-8 shadow-2xl">

          {/* Progress dots */}
          <div className="flex justify-center gap-2 mb-8">
            {["photo", "role"].map((s) => (
              <div key={s} className={`h-2 w-8 rounded-full transition-colors ${step === s ? "bg-gold" : "bg-gold-muted"}`} />
            ))}
          </div>

          {step === "photo" && (
            <>
              <h1 className="text-center text-xl font-bold text-white mb-1">
                Welcome, {user.firstName}!
              </h1>
              <p className="text-center text-sm text-gold/40/60 mb-8">Pick a profile photo or choose an avatar</p>

              {/* Chosen photo preview */}
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <Image
                    src={chosenPhoto}
                    alt="Profile"
                    width={96}
                    height={96}
                    className="rounded-full object-cover ring-4 ring-gold/30 w-24 h-24"
                  />
                  <button
                    onClick={() => fileRef.current?.click()}
                    className="absolute -bottom-1 -right-1 rounded-full bg-gold p-1.5 text-surface-base hover:bg-gold-400 transition shadow"
                  >
                    <Camera size={14} />
                  </button>
                  <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
                </div>
              </div>

              {/* Avatar grid */}
              <p className="text-xs text-gold/40/50 text-center mb-3">Or pick an avatar</p>
              <div className="grid grid-cols-6 gap-2 mb-8">
                {AVATARS.map((a) => (
                  <button
                    key={a}
                    onClick={() => { setPhoto(null); setSelectedAvatar(a); }}
                    className={`rounded-full overflow-hidden ring-2 transition ${(!photo && selectedAvatar === a) ? "ring-gold/30" : "ring-transparent hover:ring-gold/30"}`}
                  >
                    <Image src={a} alt="avatar" width={48} height={48} className="w-10 h-10 object-cover" />
                  </button>
                ))}
              </div>

              <button
                onClick={() => setStep("role")}
                className="w-full rounded-lg bg-gold py-2.5 text-sm font-semibold text-surface-base hover:bg-gold-400 transition shadow-lg shadow-gold/20"
              >
                Continue
              </button>
            </>
          )}

          {step === "role" && (
            <>
              <h1 className="text-center text-xl font-bold text-white mb-1">How will you use Alibabs?</h1>
              <p className="text-center text-sm text-gold/40/60 mb-8">You can change this later</p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <button
                  onClick={() => setRole("user")}
                  className={`flex flex-col items-center gap-3 rounded-2xl border p-6 transition ${role === "user" ? "border-gold bg-gold/10" : "border-gold/20 bg-gold-muted hover:border-gold/40"}`}
                >
                  <div className={`rounded-full p-3 ${role === "user" ? "bg-gold/20" : "bg-gold-muted"}`}>
                    <Search size={24} className="text-gold/50" />
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-white text-sm">Explorer</p>
                    <p className="text-xs text-gold/40/50 mt-1">Find skilled workers for your jobs</p>
                  </div>
                </button>

                <button
                  onClick={() => setRole("curator")}
                  className={`flex flex-col items-center gap-3 rounded-2xl border p-6 transition ${role === "curator" ? "border-gold bg-gold/10" : "border-gold/20 bg-gold-muted hover:border-gold/40"}`}
                >
                  <div className={`rounded-full p-3 ${role === "curator" ? "bg-gold/20" : "bg-gold-muted"}`}>
                    <Briefcase size={24} className="text-gold/50" />
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-white text-sm">Skilled Worker</p>
                    <p className="text-xs text-gold/40/50 mt-1">List your skills and get hired</p>
                  </div>
                </button>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep("photo")}
                  className="flex-1 rounded-lg border border-gold/30 py-2.5 text-sm font-medium text-gold/50 hover:bg-gold-muted transition"
                >
                  Back
                </button>
                <button
                  onClick={finish}
                  disabled={!role || saving}
                  className="flex-1 rounded-lg bg-gold py-2.5 text-sm font-semibold text-surface-base hover:bg-gold-400 disabled:opacity-60 transition shadow-lg shadow-gold/20"
                >
                  {saving ? "Setting up…" : "Let's go"}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
