"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import type { AuthUser } from "@/context/AuthContext";

const TOKEN_KEY = "bc_token";

function AuthCallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const oauthError = searchParams.get("error");
    if (oauthError) {
      setError("Sign-in failed. Please try again.");
      return;
    }

    const token = searchParams.get("token");
    if (!token) {
      setError("No authentication token received.");
      return;
    }

    // Fetch user profile with the token
    fetch(`/api/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`${res.status}`);
        return res.json();
      })
      .then((json) => {
        const user = json.data as AuthUser;
        login(user, token);
        const redirect = sessionStorage.getItem("oauth_redirect") ?? "/workers";
        sessionStorage.removeItem("oauth_redirect");
        router.replace(redirect);
      })
      .catch((err) => {
        setError(`Sign-in failed (${err?.message ?? "unknown"}). Please try again.`);
        localStorage.removeItem(TOKEN_KEY);
      });
  }, [searchParams, login, router]);

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
        <div className="w-full max-w-sm rounded-2xl border bg-white p-8 text-center shadow-sm">
          <p className="text-sm font-medium text-red-600">{error}</p>
          <a
            href="/auth/login"
            className="mt-4 inline-block rounded-lg bg-gold px-5 py-2 text-sm font-medium text-surface-base hover:bg-gold-dark"
          >
            Back to Sign In
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="flex flex-col items-center gap-3 text-gray-500">
        <Loader2 size={32} className="animate-spin text-gold" />
        <p className="text-sm">Signing you in…</p>
      </div>
    </div>
  );
}

export default function AuthCallbackPage() {
  return (
    <Suspense>
      <AuthCallbackContent />
    </Suspense>
  );
}
