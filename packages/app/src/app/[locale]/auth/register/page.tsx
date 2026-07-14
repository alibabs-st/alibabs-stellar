"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Zap, Star, Shield, Wallet } from "lucide-react";
import { registerSchema, type RegisterInput, authApi } from "@/lib/auth";
import FormField from "@/components/FormField";
import PasswordStrength from "@/components/PasswordStrength";
import { cn } from "@/lib/utils";

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api";

// Dicebear avatars seeded for realistic worker personas
const WORKERS = [
  { seed: "AmaraOkafor",   bg: "ffd5dc", role: "Plumber",          name: "Amara O.",  rating: 4.9, jobs: 142 },
  { seed: "SegunBalogun",  bg: "b6e3f4", role: "Electrician",      name: "Segun B.",  rating: 4.8, jobs: 98  },
  { seed: "FatimaAliyu",   bg: "c0aede", role: "Carpenter",        name: "Fatima A.", rating: 5.0, jobs: 67  },
  { seed: "TundeAdeyemi",  bg: "d1d4f9", role: "Full-stack Dev",   name: "Tunde A.",  rating: 4.9, jobs: 203 },
  { seed: "BlessingEze",   bg: "ffdfbf", role: "UI/UX Designer",   name: "Blessing E.",rating: 4.7, jobs: 55 },
  { seed: "EmekaOsita",    bg: "f4d1ae", role: "Welder",           name: "Emeka O.",  rating: 4.8, jobs: 88  },
];

export default function RegisterPage() {
  const router = useRouter();
  const [apiError, setApiError] = useState<string | null>(null);

  const { register, handleSubmit, watch, formState: { errors, isSubmitting, touchedFields, dirtyFields } } =
    useForm<RegisterInput>({ resolver: zodResolver(registerSchema), mode: "onChange" });

  const passwordValue = watch("password") ?? "";
  const confirmValue  = watch("confirmPassword") ?? "";
  const isValid = (field: keyof RegisterInput) => dirtyFields[field] && !errors[field];

  const onSubmit = async (data: RegisterInput) => {
    setApiError(null);
    try {
      const { confirmPassword: _cp, ...payload } = data;
      await authApi.register(payload);
      router.push("/auth/verify-email");
    } catch (err: unknown) {
      setApiError(err instanceof Error ? err.message : "Registration failed");
    }
  };

  const inputClass = (hasError?: boolean, valid?: boolean) =>
    cn(
      "w-full rounded-xl border bg-[#110a00] px-4 py-3 text-sm text-white placeholder-[#4a3520] outline-none transition-all",
      "focus:ring-2 focus:ring-[#f59e0b]/40 focus:border-[#f59e0b]",
      hasError  ? "border-red-500/60  focus:ring-red-500/40"   : "",
      valid && !hasError ? "border-green-500/50 focus:ring-green-500/30" : "",
      !hasError && !valid ? "border-[#2a1a08]" : ""
    );

  return (
    <div className="flex min-h-screen" style={{ background: "#0a0600" }}>

      {/* ── Left panel: worker showcase ─────────────────────────────────── */}
      <div className="relative hidden lg:flex lg:w-[52%] flex-col overflow-hidden"
        style={{ background: "linear-gradient(160deg,#1a0f00 0%,#2d1800 45%,#0d0800 100%)" }}>

        {/* Ambient glow */}
        <div className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse 80% 60% at 30% 50%, rgba(245,158,11,0.14) 0%, transparent 70%)" }} />

        {/* Top brand */}
        <div className="relative z-10 flex items-center gap-2.5 p-8">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg"
            style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)", boxShadow: "0 0 16px rgba(245,158,11,0.5)" }}>
            <Zap size={15} fill="#05080f" stroke="none" />
          </span>
          <span className="text-[19px] font-black tracking-tight text-white">
            Ali<span style={{ color: "#f59e0b" }}>babs</span>
          </span>
        </div>

        {/* Hero copy */}
        <div className="relative z-10 flex-1 flex flex-col justify-center px-10 pb-10">
          <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 mb-5 w-fit text-[11px] font-semibold uppercase tracking-widest"
            style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.2)", color: "#fbbf24" }}>
            <Zap size={10} fill="#f59e0b" stroke="none" /> Built on Stellar
          </div>
          <h2 className="text-3xl font-black text-white leading-snug mb-3">
            Work without borders.<br />
            <span style={{ color: "#f59e0b" }}>Get paid in seconds.</span>
          </h2>
          <p className="text-sm leading-relaxed mb-8 max-w-xs" style={{ color: "rgba(251,191,36,0.55)" }}>
            Join thousands of tradespeople and freelancers earning directly on Stellar — no middlemen, no platform cut.
          </p>

          {/* Worker avatar grid */}
          <div className="grid grid-cols-3 gap-3 mb-8">
            {WORKERS.map((w) => (
              <div key={w.seed}
                className="rounded-2xl p-3 flex flex-col items-center gap-2 transition-all hover:scale-[1.03]"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(245,158,11,0.1)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://api.dicebear.com/7.x/personas/svg?seed=${w.seed}&backgroundColor=${w.bg}`}
                  alt={w.name}
                  width={52}
                  height={52}
                  className="rounded-full"
                />
                <div className="text-center">
                  <p className="text-[11px] font-semibold text-white leading-tight">{w.name}</p>
                  <p className="text-[10px] mt-0.5" style={{ color: "#f59e0b" }}>{w.role}</p>
                  <div className="flex items-center justify-center gap-0.5 mt-1">
                    <Star size={9} fill="#fbbf24" stroke="none" />
                    <span className="text-[10px] font-medium text-white">{w.rating}</span>
                    <span className="text-[10px]" style={{ color: "#7a5c38" }}>· {w.jobs} jobs</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Trust pills */}
          <div className="flex flex-wrap gap-2">
            {[
              { icon: <Shield size={11} />, label: "0% platform fee" },
              { icon: <Zap size={11} fill="#f59e0b" stroke="none" />, label: "Stellar escrow" },
              { icon: <Wallet size={11} />, label: "Instant payouts" },
            ].map(({ icon, label }) => (
              <span key={label}
                className="flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium"
                style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.15)", color: "#fbbf24" }}>
                {icon}{label}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom stat bar */}
        <div className="relative z-10 mx-8 mb-8 rounded-2xl px-6 py-4 flex items-center justify-between gap-4"
          style={{ background: "rgba(0,0,0,0.35)", border: "1px solid rgba(245,158,11,0.1)", backdropFilter: "blur(10px)" }}>
          {[
            { value: "500+",  label: "Active workers" },
            { value: "4.9★",  label: "Avg. rating"    },
            { value: "~3s",   label: "Settlement"      },
          ].map(({ value, label }) => (
            <div key={label} className="text-center flex-1">
              <p className="text-lg font-black" style={{ color: "#fbbf24" }}>{value}</p>
              <p className="text-[11px]" style={{ color: "#7a5c38" }}>{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Right panel: form ────────────────────────────────────────────── */}
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-10 lg:py-0 overflow-y-auto"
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
            <h1 className="text-2xl font-black text-white">Create your account</h1>
            <p className="mt-1 text-sm" style={{ color: "#7a5c38" }}>
              Join 500+ workers and clients. Free forever.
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
            <span className="text-xs" style={{ color: "#4a3520" }}>or sign up with email</span>
            <div className="h-px flex-1" style={{ background: "rgba(245,158,11,0.12)" }} />
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
            {apiError && (
              <div className="rounded-xl px-4 py-3 text-sm text-red-400"
                style={{ background: "rgba(220,38,38,0.08)", border: "1px solid rgba(220,38,38,0.25)" }}>
                {apiError}
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <FormField label="First name" id="firstName"
                error={touchedFields.firstName ? errors.firstName?.message : undefined}
                isValid={isValid("firstName")}>
                <input id="firstName" type="text" autoComplete="given-name" placeholder="John"
                  {...register("firstName")}
                  className={inputClass(touchedFields.firstName && !!errors.firstName, isValid("firstName"))} />
              </FormField>
              <FormField label="Last name" id="lastName"
                error={touchedFields.lastName ? errors.lastName?.message : undefined}
                isValid={isValid("lastName")}>
                <input id="lastName" type="text" autoComplete="family-name" placeholder="Doe"
                  {...register("lastName")}
                  className={inputClass(touchedFields.lastName && !!errors.lastName, isValid("lastName"))} />
              </FormField>
            </div>

            <FormField label="Email" id="email"
              error={touchedFields.email ? errors.email?.message : undefined}
              isValid={isValid("email")}>
              <input id="email" type="email" autoComplete="email" placeholder="you@example.com"
                {...register("email")}
                className={inputClass(touchedFields.email && !!errors.email, isValid("email"))} />
            </FormField>

            <FormField label="Password" id="password"
              error={touchedFields.password ? errors.password?.message : undefined}
              isValid={isValid("password")} hint="At least 8 characters">
              <input id="password" type="password" autoComplete="new-password" placeholder="Min. 8 characters"
                {...register("password")}
                className={inputClass(touchedFields.password && !!errors.password, isValid("password"))} />
              <PasswordStrength password={passwordValue} />
            </FormField>

            <FormField label="Confirm password" id="confirmPassword"
              error={touchedFields.confirmPassword ? errors.confirmPassword?.message : undefined}
              isValid={!!confirmValue && !errors.confirmPassword && confirmValue === passwordValue}>
              <input id="confirmPassword" type="password" autoComplete="new-password" placeholder="••••••••"
                {...register("confirmPassword")}
                className={inputClass(
                  touchedFields.confirmPassword && !!errors.confirmPassword,
                  !!confirmValue && !errors.confirmPassword && confirmValue === passwordValue
                )} />
            </FormField>

            <button type="submit" disabled={isSubmitting}
              className="mt-1 flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-[#05080f] disabled:opacity-60 transition-all hover:brightness-110 shadow-lg"
              style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)", boxShadow: "0 0 24px rgba(245,158,11,0.3)" }}>
              {isSubmitting ? <Loader2 size={15} className="animate-spin" /> : <Zap size={15} fill="#05080f" stroke="none" />}
              {isSubmitting ? "Creating account…" : "Create free account"}
            </button>
          </form>

          <p className="mt-5 text-center text-sm" style={{ color: "#4a3520" }}>
            Already have an account?{" "}
            <Link href="/auth/login" className="font-semibold hover:underline" style={{ color: "#f59e0b" }}>
              Sign in
            </Link>
          </p>

          <p className="mt-4 text-center text-[11px] leading-relaxed" style={{ color: "#2e1e0a" }}>
            By signing up you agree to our{" "}
            <Link href="/terms" className="hover:underline" style={{ color: "#4a3520" }}>Terms</Link>
            {" "}and{" "}
            <Link href="/privacy" className="hover:underline" style={{ color: "#4a3520" }}>Privacy Policy</Link>.
          </p>
        </div>
      </div>
    </div>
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
