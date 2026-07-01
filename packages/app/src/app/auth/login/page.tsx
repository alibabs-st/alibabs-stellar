"use client";

import { useState, type FormEvent, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const API = process.env.NEXT_PUBLIC_API_URL ?? "/api";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const { login } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function set(field: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const json = await res.json();

      if (!res.ok) {
        setError(json.message ?? "Invalid credentials.");
        return;
      }

      login(json.data, json.token);
      router.push("/");
    } catch {
      setError("Network error. Is the API running?");
    } finally {
      setLoading(false);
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
            <p className="mt-2 text-sm text-gold/40/60">Sign in to your account</p>
          </div>

          {params.get("registered") && (
            <div className="mb-4 rounded-lg border border-green-500/30 bg-green-500/10 px-3 py-2.5 text-sm text-green-400">
              Account created! Check your email to verify, then sign in.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-gold/40/70">Email</label>
              <input
                required
                type="email"
                value={form.email}
                onChange={set("email")}
                placeholder="jane@example.com"
                className="w-full rounded-lg border border-gold/30 bg-surface-raised px-3 py-2.5 text-sm text-white placeholder-gold/30 outline-none focus:border-gold focus:ring-1 focus:ring-gold transition"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-gold/40/70">Password</label>
              <input
                required
                type="password"
                value={form.password}
                onChange={set("password")}
                placeholder="Your password"
                className="w-full rounded-lg border border-gold/30 bg-surface-raised px-3 py-2.5 text-sm text-white placeholder-gold/30 outline-none focus:border-gold focus:ring-1 focus:ring-gold transition"
              />
            </div>

            {error && (
              <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2.5 text-sm text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-gold py-2.5 text-sm font-semibold text-surface-base hover:bg-gold-400 disabled:opacity-60 transition-colors shadow-lg shadow-gold/20 mt-2"
            >
              {loading ? "Signing inâ€¦" : "Sign in"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gold/40/50">
            No account?{" "}
            <Link href="/auth/register" className="text-gold/60 hover:text-gold/50 font-medium">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
