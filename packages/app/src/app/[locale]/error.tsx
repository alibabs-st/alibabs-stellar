"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[ErrorBoundary]", error);
  }, [error]);

  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center px-4 text-center"
      style={{ background: "#05080f" }}
    >
      <div
        className="flex h-16 w-16 items-center justify-center rounded-full mb-6"
        style={{ background: "rgba(220,38,38,0.1)", border: "1px solid rgba(220,38,38,0.3)" }}
      >
        <AlertTriangle size={28} className="text-red-400" />
      </div>
      <h1 className="text-2xl font-bold text-white">Something went wrong</h1>
      <p className="mt-3 max-w-sm text-sm" style={{ color: "#a0b0cc" }}>
        An unexpected error occurred. Our team has been notified.
      </p>
      {/* Temporary debug — remove after fixing */}
      <pre className="mt-4 max-w-lg rounded-xl p-4 text-left text-xs text-red-300 overflow-auto"
        style={{ background: "rgba(220,38,38,0.08)", border: "1px solid rgba(220,38,38,0.2)" }}>
        {error?.message}
        {"\n"}
        {error?.stack}
      </pre>
      <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
        <button
          onClick={reset}
          className="flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-[#05080f] transition-all hover:brightness-110"
          style={{ background: "linear-gradient(135deg, #fbbf24, #f59e0b)" }}
        >
          <RefreshCw size={15} />
          Try again
        </button>
        <Link
          href="/"
          className="rounded-xl px-6 py-3 text-sm font-medium transition-colors hover:bg-white/5"
          style={{ border: "1px solid #1e2a42", color: "#a0b0cc" }}
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
