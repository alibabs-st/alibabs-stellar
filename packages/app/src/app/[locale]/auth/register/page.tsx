"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { registerSchema, type RegisterInput, authApi } from "@/lib/auth";
import FormField from "@/components/FormField";
import PasswordStrength from "@/components/PasswordStrength";
import { cn } from "@/lib/utils";

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api";

export default function RegisterPage() {
  const router = useRouter();
  const [apiError, setApiError] = useState<string | null>(null);

  const { register, handleSubmit, watch, formState: { errors, isSubmitting, touchedFields, dirtyFields } } =
    useForm<RegisterInput>({ resolver: zodResolver(registerSchema), mode: "onChange" });

  const passwordValue = watch("password") ?? "";
  const confirmValue = watch("confirmPassword") ?? "";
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
      "w-full rounded-lg border border-[#1e2a42] bg-[#0f1628] px-3 py-2.5 pr-9 text-sm text-[#eef2ff] placeholder-[#4d6080] outline-none focus:ring-2 focus:ring-[#f59e0b] focus:border-[#f59e0b] transition-colors",
      hasError && "border-red-500 focus:ring-red-500",
      valid && !hasError && "border-green-500 focus:ring-green-500"
    );

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10" style={{ background: "#05080f" }}>
      <div className="w-full max-w-md rounded-2xl p-8 shadow-2xl" style={{ background: "#0c1220", border: "1px solid #1e2a42" }}>
        <div className="mb-6 text-center">
          <Link href="/" className="text-2xl font-black text-white">
            Ali<span style={{ color: "#f59e0b" }}>babs</span>
          </Link>
          <p className="mt-2 text-sm font-medium text-white">Join 500+ workers and clients</p>
          <p className="mt-1 text-xs" style={{ color: "#a0b0cc" }}>No platform fees. Paid directly on Stellar.</p>
        </div>

        {/* OAuth */}
        <div className="flex flex-col gap-2">
          <a href={`${API}/auth/google`}
            className="flex w-full items-center justify-center gap-2 rounded-lg border py-2.5 text-sm font-medium transition-colors hover:bg-[#0f1628]"
            style={{ borderColor: "#1e2a42", color: "#eef2ff" }}>
            <GoogleIcon /> Sign up with Google
          </a>
          <a href={`${API}/auth/github`}
            className="flex w-full items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium transition-colors hover:brightness-110"
            style={{ background: "#161b22", border: "1px solid #30363d", color: "#eef2ff" }}>
            <GitHubIcon /> Sign up with GitHub
          </a>
        </div>

        <div className="my-4 flex items-center gap-3">
          <div className="h-px flex-1" style={{ background: "#1e2a42" }} />
          <span className="text-xs" style={{ color: "#5a6e8a" }}>or</span>
          <div className="h-px flex-1" style={{ background: "#1e2a42" }} />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
          {apiError && (
            <div className="rounded-lg px-4 py-3 text-sm text-red-400" style={{ background: "rgba(220,38,38,0.1)", border: "1px solid rgba(220,38,38,0.3)" }}>
              {apiError}
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <FormField label="First name" id="firstName" error={touchedFields.firstName ? errors.firstName?.message : undefined} isValid={isValid("firstName")}>
              <input id="firstName" type="text" autoComplete="given-name" placeholder="John"
                {...register("firstName")} className={inputClass(touchedFields.firstName && !!errors.firstName, isValid("firstName"))} />
            </FormField>
            <FormField label="Last name" id="lastName" error={touchedFields.lastName ? errors.lastName?.message : undefined} isValid={isValid("lastName")}>
              <input id="lastName" type="text" autoComplete="family-name" placeholder="Doe"
                {...register("lastName")} className={inputClass(touchedFields.lastName && !!errors.lastName, isValid("lastName"))} />
            </FormField>
          </div>

          <FormField label="Email" id="email" error={touchedFields.email ? errors.email?.message : undefined} isValid={isValid("email")} hint="We'll send a verification link to this address">
            <input id="email" type="email" autoComplete="email" placeholder="you@example.com"
              {...register("email")} className={inputClass(touchedFields.email && !!errors.email, isValid("email"))} />
          </FormField>

          <FormField label="Password" id="password" error={touchedFields.password ? errors.password?.message : undefined} isValid={isValid("password")} hint="At least 8 characters">
            <input id="password" type="password" autoComplete="new-password" placeholder="Min. 8 characters"
              {...register("password")} className={inputClass(touchedFields.password && !!errors.password, isValid("password"))} />
            <PasswordStrength password={passwordValue} />
          </FormField>

          <FormField label="Confirm password" id="confirmPassword" error={touchedFields.confirmPassword ? errors.confirmPassword?.message : undefined}
            isValid={!!confirmValue && !errors.confirmPassword && confirmValue === passwordValue}>
            <input id="confirmPassword" type="password" autoComplete="new-password" placeholder="••••••••"
              {...register("confirmPassword")} className={inputClass(touchedFields.confirmPassword && !!errors.confirmPassword, !!confirmValue && !errors.confirmPassword && confirmValue === passwordValue)} />
          </FormField>

          <button type="submit" disabled={isSubmitting}
            className="mt-1 flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold text-[#05080f] disabled:opacity-60 transition-all hover:brightness-110"
            style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)" }}>
            {isSubmitting && <Loader2 size={15} className="animate-spin" />}
            Create account
          </button>
        </form>

        <p className="mt-5 text-center text-sm" style={{ color: "#a0b0cc" }}>
          Already have an account?{" "}
          <Link href="/auth/login" className="font-medium hover:underline" style={{ color: "#f59e0b" }}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" />
      <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" />
      <path fill="#FBBC05" d="M3.964 10.707A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.707V4.961H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.039l3.007-2.332z" />
      <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.961L3.964 7.293C4.672 5.163 6.656 3.58 9 3.58z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222 0 1.604-.015 2.896-.015 3.293 0 .322.216.694.825.576C20.565 21.796 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}
