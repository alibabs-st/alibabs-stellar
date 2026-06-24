"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const API = process.env.NEXT_PUBLIC_API_URL ?? "/api";

export default function RegisterPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function set(field: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (form.password !== form.confirm) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          password: form.password,
        }),
      });

      const json = await res.json();

      if (!res.ok) {
        setError(json.message ?? "Registration failed. Please try again.");
        return;
      }

      // Redirect to OTP verify page
      router.push(`/auth/verify?email=${encodeURIComponent(form.email)}`)
    } catch {
      setError("Network error. Is the API running?");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="rounded-2xl border border-blue-900/50 bg-[#0d1f3c]/80 backdrop-blur p-8 shadow-2xl">
          <div className="mb-8 text-center">
            <Link href="/" className="text-2xl font-bold text-white tracking-tight">
              Ali<span className="text-blue-400">babs</span>
            </Link>
            <p className="mt-2 text-sm text-blue-200/60">Create your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-blue-200/70">First name</label>
                <input
                  required
                  type="text"
                  value={form.firstName}
                  onChange={set("firstName")}
                  placeholder="Jane"
                  className="w-full rounded-lg border border-blue-800/60 bg-blue-950/50 px-3 py-2.5 text-sm text-white placeholder-blue-400/40 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 transition"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-blue-200/70">Last name</label>
                <input
                  required
                  type="text"
                  value={form.lastName}
                  onChange={set("lastName")}
                  placeholder="Doe"
                  className="w-full rounded-lg border border-blue-800/60 bg-blue-950/50 px-3 py-2.5 text-sm text-white placeholder-blue-400/40 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 transition"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-blue-200/70">Email</label>
              <input
                required
                type="email"
                value={form.email}
                onChange={set("email")}
                placeholder="jane@example.com"
                className="w-full rounded-lg border border-blue-800/60 bg-blue-950/50 px-3 py-2.5 text-sm text-white placeholder-blue-400/40 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 transition"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-blue-200/70">Password</label>
              <input
                required
                type="password"
                value={form.password}
                onChange={set("password")}
                placeholder="Min. 8 characters"
                minLength={8}
                className="w-full rounded-lg border border-blue-800/60 bg-blue-950/50 px-3 py-2.5 text-sm text-white placeholder-blue-400/40 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 transition"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-blue-200/70">Confirm password</label>
              <input
                required
                type="password"
                value={form.confirm}
                onChange={set("confirm")}
                placeholder="Re-enter password"
                className="w-full rounded-lg border border-blue-800/60 bg-blue-950/50 px-3 py-2.5 text-sm text-white placeholder-blue-400/40 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 transition"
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
              className="w-full rounded-lg bg-blue-500 py-2.5 text-sm font-semibold text-white hover:bg-blue-400 disabled:opacity-60 transition-colors shadow-lg shadow-blue-500/20 mt-2"
            >
              {loading ? "Creating account…" : "Create account"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-blue-200/50">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-blue-400 hover:text-blue-300 font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
