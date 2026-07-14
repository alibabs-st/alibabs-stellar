"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Zap, Star, ArrowRight } from "lucide-react";
import { loginSchema, type LoginInput, authApi } from "@/lib/auth";
import { useAuth } from "@/context/AuthContext";
import type { AuthUser } from "@/context/AuthContext";
import FormField from "@/components/FormField";
import { cn } from "@/lib/utils";

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api";

const TESTIMONIALS = [
  { seed: "AmaraOkafor",  bg: "ffd5dc", name: "Amara O.",   role: "Plumber",        quote: "Got paid in 3 seconds after job completion. Never going back to cash.", rating: 5 },
  { seed: "TundeAdeyemi", bg: "d1d4f9", name: "Tunde A.",   role: "Full-stack Dev", quote: "The escrow system means clients actually pay. Zero payment disputes.", rating: 5 },
  { seed: "FatimaAliyu",  bg: "c0aede", name: "Fatima A.",  role: "Carpenter",      quote: "My reputation is on-chain. Clients trust me before we even meet.", rating: 5 },
];

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") ?? "/workers";
  const { login } = useAuth();
  const [apiError, setApiError] = useState<string | null>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const { register, handleSubmit, formState: { errors, isSubmitting, touchedFields, dirtyFields } } =
    useForm<LoginInput>({ resolver: zodResolver(loginSchema), mode: "onChange" });

  const isValid = (field: keyof LoginInput) => dirtyFields[field] && !errors[field];

  const onSubmit = async (data: LoginInput) => {
    setApiError(null);
    try {
      const res = await authApi.login(data);
      login(res.data as AuthUser, res.token);
      router.push(redirect);
    } catch (err: unknown) {
      setApiError(err instanceof Error ? err.message : "Login failed");
    }
  };

  const inputClass = (hasError?: boolean, valid?: boolean) =>
    cn(
      "w-full rounded-xl border bg-[#110a00] px-4 py-3 text-sm text-white placeholder-[#4a3520] outline-none transition-all",
      "focus:ring-2 focus:ring-[#f59e0b]/40 focus:border-[#f59e0b]",
      hasError ? "border-red-500/60 focus:ring-red-500/40" : "",
      valid && !hasError ? "border-green-500/50 focus:ring-green-500/30" : "",
      !hasError && !valid ? "border-[#2a1a08]" : ""
    );

  const t = TESTIMONIALS[activeTestimonial];

  return (
    <div className="flex min-h-screen" style={{ background: "#0a0600" }}>

      {/* ── Left panel ──────────────────────────────────────────────────── */}
      <div className="relative hidden lg:flex lg:w-[52%] flex-col overflow-hidden"
        style={{ background: "linear-gradient(160deg,#1a0f00 0%,#2d1800 45%,#0d0800 100%)" }}>

        <div className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse 80% 60% at 30% 50%, rgba(245,158,11,0.14) 0%, transparent 70%)" }} />

        {/* Brand */}
        <div className="relative z-10 flex items-center gap-2.5 p-8">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg"
            style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)", boxShadow: "0 0 16px rgba(245,158,11,0.5)" }}>
            <Zap size={15} fill="#05080f" stroke="none" />
          </span>
          <span className="text-[19px] font-black tracking-tight text-white">
            Ali<span style={{ color: "#f59e0b" }}>babs</span>
          </span>
        </div>

        {/* Main copy */}
        <div className="relative z-10 flex-1 flex flex-col justify-center px-10 pb-10">
          <h2 className="text-3xl font-black text-white leading-snug mb-3">
            Welcome back.<br />
            <span style={{ color: "#f59e0b" }}>Your next job awaits.</span>
          </h2>
          <p className="text-sm leading-relaxed mb-10 max-w-xs" style={{ color: "rgba(251,191,36,0.55)" }}>
            Sign in to manage your contracts, track payments, and connect with clients globally.
          </p>

          {/* Testimonial card */}
          <div className="rounded-2xl p-5 mb-4"
            style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(245,158,11,0.15)", backdropFilter: "blur(10px)" }}>
            <div className="flex gap-0.5 mb-3">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} size={12} fill="#fbbf24" stroke="none" />
              ))}
            </div>
            <p className="text-sm leading-relaxed text-white mb-4">"{t.quote}"</p>
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://api.dicebear.com/7.x/personas/svg?seed=${t.seed}&backgroundColor=${t.bg}`}
                alt={t.name}
                width={36}
                height={36}
                className="rounded-full"
              />
              <div>
                <p className="text-sm font-semibold text-white">{t.name}</p>
                <p className="text-xs" style={{ color: "#f59e0b" }}>{t.role}</p>
              </div>
            </div>
          </div>

          {/* Testimonial dots */}
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveTestimonial(i)}
                className="rounded-full transition-all"
                style={{
                  height: "6px",
                  width: i === activeTestimonial ? "20px" : "6px",
                  background: i === activeTestimonial ? "#f59e0b" : "rgba(245,158,11,0.2)",
                }}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="relative z-10 mx-8 mb-8 rounded-2xl p-5 flex items-center justify-between gap-4"
          style={{ background: "rgba(245,158,11,0.07)", border: "1px solid rgba(245,158,11,0.15)" }}>
          <div>
            <p className="text-sm font-semibold text-white">New to Alibabs?</p>
            <p className="text-xs mt-0.5" style={{ color: "#7a5c38" }}>Free to join. 0% platform fee.</p>
          </div>
          <Link href="/auth/register"
            className="flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold text-[#05080f] transition-all hover:brightness-110 shrink-0"
            style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)" }}>
            Sign up <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* ── Right panel: form ────────────────────────────────────────────── */}
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-10 lg:py-0"
        style={{ background: "linear-gradient(160deg,#0d0800 0%,#0a0600 100%)" }}>

        {/* Mobile brand */}
        <Link href="/" className="lg:hidden flex items-center gap-2 mb-8">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg"
            style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)" }}>
            <Zap size={15} fill="#05080f" stroke="none" />
          </span>
          <span className="text-[19px] font-black tracking-tight text-white">
            Ali<span style={{ color: "#f59e0b" }}>babs</span>
          </span>
        </Link>

        <div className="w-full max-w-[400px]">
          <div className="mb-7">
            <h1 className="text-2xl font-black text-white">Sign in</h1>
            <p className="mt-1 text-sm" style={{ color: "#7a5c38" }}>
              Good to have you back.
            </p>
          </div>

          {/* OAuth */}
          <div className="flex flex-col gap-2.5 mb-5">
            <a href={`${API}/auth/google`}
              className="flex w-full items-center justify-center gap-2.5 rounded-xl py-3 text-sm font-medium transition-all hover:brightness-110"
              style={{ background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.15)", color: "#eef2ff" }}>
              <GoogleIcon /> Continue with Google
            </a>
            <a href={`${API}/auth/github`}
              className="flex w-full items-center justify-center gap-2.5 rounded-xl py-3 text-sm font-medium transition-all hover:brightness-110"
              style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(245,158,11,0.1)", color: "#eef2ff" }}>
              <GitHubIcon /> Continue with GitHub
            </a>
          </div>

          <div className="flex items-center gap-3 mb-5">
            <div className="h-px flex-1" style={{ background: "rgba(245,158,11,0.12)" }} />
            <span className="text-xs" style={{ color: "#4a3520" }}>or sign in with email</span>
            <div className="h-px flex-1" style={{ background: "rgba(245,158,11,0.12)" }} />
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
            {apiError && (
              <div className="rounded-xl px-4 py-3 text-sm text-red-400"
                style={{ background: "rgba(220,38,38,0.08)", border: "1px solid rgba(220,38,38,0.25)" }}>
                {apiError}
              </div>
            )}

            <FormField label="Email" id="email"
              error={touchedFields.email ? errors.email?.message : undefined}
              isValid={isValid("email")}>
              <input id="email" type="email" autoComplete="email" placeholder="you@example.com"
                {...register("email")}
                className={inputClass(touchedFields.email && !!errors.email, isValid("email"))} />
            </FormField>

            <FormField label="Password" id="password"
              error={touchedFields.password ? errors.password?.message : undefined}
              isValid={isValid("password")}>
              <input id="password" type="password" autoComplete="current-password" placeholder="••••••••"
                {...register("password")}
                className={inputClass(touchedFields.password && !!errors.password, isValid("password"))} />
            </FormField>

            <div className="flex justify-end -mt-1">
              <Link href="/auth/forgot-password" className="text-xs hover:underline" style={{ color: "#f59e0b" }}>
                Forgot password?
              </Link>
            </div>

            <button type="submit" disabled={isSubmitting}
              className="flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-[#05080f] disabled:opacity-60 transition-all hover:brightness-110"
              style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)", boxShadow: "0 0 24px rgba(245,158,11,0.3)" }}>
              {isSubmitting ? <Loader2 size={15} className="animate-spin" /> : <Zap size={15} fill="#05080f" stroke="none" />}
              {isSubmitting ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <p className="mt-5 text-center text-sm" style={{ color: "#4a3520" }}>
            Don&apos;t have an account?{" "}
            <Link href="/auth/register" className="font-semibold hover:underline" style={{ color: "#f59e0b" }}>
              Sign up free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"/>
      <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"/>
      <path fill="#FBBC05" d="M3.964 10.707A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.707V4.961H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.039l3.007-2.332z"/>
      <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.961L3.964 7.293C4.672 5.163 6.656 3.58 9 3.58z"/>
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222 0 1.604-.015 2.896-.015 3.293 0 .322.216.694.825.576C20.565 21.796 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  );
}
