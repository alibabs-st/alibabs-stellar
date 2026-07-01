"use client";

import { useState, useRef, type FormEvent, type KeyboardEvent, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const API = process.env.NEXT_PUBLIC_API_URL ?? "/api";

function VerifyForm() {
  const router = useRouter();
  const params = useSearchParams();
  const email = params.get("email") ?? "";
  const { login } = useAuth();

  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [resent, setResent] = useState(false);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (!email) router.replace("/auth/register");
  }, [email, router]);

  function handleDigit(i: number, val: string) {
    const v = val.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[i] = v;
    setDigits(next);
    if (v && i < 5) inputs.current[i + 1]?.focus();
  }

  function handleKey(i: number, e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !digits[i] && i > 0) {
      inputs.current[i - 1]?.focus();
    }
  }

  function handlePaste(e: React.ClipboardEvent) {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (pasted.length === 6) {
      setDigits(pasted.split(""));
      inputs.current[5]?.focus();
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const code = digits.join("");
    if (code.length < 6) { setError("Enter the 6-digit code."); return; }
    setError(null);
    setLoading(true);
    try {
      const res = await fetch(`${API}/auth/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code }),
      });
      const json = await res.json();
      if (!res.ok) { setError(json.message ?? "Invalid code."); return; }
      login(json.data, json.token);
      router.push("/onboarding");
    } catch {
      setError("Network error.");
    } finally {
      setLoading(false);
    }
  }

  async function resend() {
    setResending(true);
    setResent(false);
    try {
      await fetch(`${API}/auth/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setResent(true);
    } finally {
      setResending(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <div className="rounded-2xl border border-gold/20 bg-[#0f0a00]/90 backdrop-blur p-8 shadow-2xl">
          <div className="mb-8 text-center">
            <Link href="/" className="text-2xl font-bold text-white tracking-tight">
              Ali<span className="text-gold/60">babs</span>
            </Link>
            <p className="mt-2 text-sm text-gold/40/60">
              We sent a 6-digit code to <span className="text-gold/50">{email}</span>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex justify-center gap-3" onPaste={handlePaste}>
              {digits.map((d, i) => (
                <input
                  key={i}
                  ref={el => { inputs.current[i] = el }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={d}
                  onChange={e => handleDigit(i, e.target.value)}
                  onKeyDown={e => handleKey(i, e)}
                  className="h-14 w-12 rounded-xl border border-gold/30 bg-surface-raised text-center text-2xl font-bold text-white outline-none focus:border-gold focus:ring-2 focus:ring-gold transition"
                />
              ))}
            </div>

            {error && (
              <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2.5 text-sm text-red-400 text-center">
                {error}
              </p>
            )}
            {resent && (
              <p className="rounded-lg border border-green-500/30 bg-green-500/10 px-3 py-2.5 text-sm text-green-400 text-center">
                New code sent.
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-gold py-2.5 text-sm font-semibold text-surface-base hover:bg-gold-400 disabled:opacity-60 transition-colors shadow-lg shadow-gold/20"
            >
              {loading ? "Verifying…" : "Verify"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gold/40/50">
            Didn&apos;t get it?{" "}
            <button
              onClick={resend}
              disabled={resending}
              className="text-gold/60 hover:text-gold/50 font-medium disabled:opacity-60"
            >
              {resending ? "Sending…" : "Resend code"}
            </button>
          </p>
        </div>
      </div>
    </main>
  );
}

export default function VerifyPage() {
  return (
    <Suspense>
      <VerifyForm />
    </Suspense>
  );
}
