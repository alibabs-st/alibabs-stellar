"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { TrendingUp, Briefcase, Clock, Wallet, CheckCircle2, AlertCircle } from "lucide-react";
import { getEarnings, getContracts } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import type { Earnings, Contract } from "@/types";

const STATUS_COLOR: Record<string, string> = {
  active: "bg-gold-muted text-gold",
  completed: "bg-green-100 text-green-700",
  cancelled: "bg-gray-100 text-gray-500",
  disputed: "bg-red-100 text-red-700",
};

const MILESTONE_COLOR: Record<string, string> = {
  pending: "bg-gray-100 text-gray-500",
  in_progress: "bg-gold-muted text-gold",
  pending_review: "bg-yellow-100 text-yellow-700",
  approved: "bg-green-100 text-green-700",
  disputed: "bg-red-100 text-red-600",
};

export default function FreelanceDashboardPage() {
  const { user } = useAuth();
  const [earnings, setEarnings] = useState<Earnings | null>(null);
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([getEarnings(), getContracts("worker")])
      .then(([e, c]) => { setEarnings(e.data); setContracts(c.data); })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (!user) return null;

  if (loading) return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="grid gap-4 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-28 animate-pulse rounded-xl bg-gray-100" />)}
      </div>
    </div>
  );

  if (error) return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="rounded-xl bg-red-50 px-5 py-4 text-red-700">
        {error === "No freelancer profile found"
          ? <p>You don&apos;t have a freelancer profile yet. <Link href="/freelance/register" className="underline font-medium">Create one →</Link></p>
          : <p>{error}</p>
        }
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Freelancer Dashboard</h1>
        <Link href="/freelance/packages/new" className="rounded-lg bg-gold px-4 py-2.5 text-sm font-medium text-surface-base hover:bg-gold-dark transition-colors">
          + New Package
        </Link>
      </div>

      {/* Stats */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={<TrendingUp className="text-gold" size={20} />} label="Total Earned" value={`${earnings?.totalXlm.toFixed(2) ?? "0"} XLM`} />
        <StatCard icon={<TrendingUp className="text-green-500" size={20} />} label="This Month" value={`${earnings?.monthXlm.toFixed(2) ?? "0"} XLM`} />
        <StatCard icon={<Briefcase className="text-crimson" size={20} />} label="Active Contracts" value={String(earnings?.activeContracts ?? 0)} />
        <StatCard icon={<Clock className="text-yellow-500" size={20} />} label="Pending Milestones" value={String(earnings?.pendingMilestones ?? 0)} />
      </div>

      {/* Wallet warning */}
      {earnings && !earnings.walletConnected && (
        <div className="mb-6 flex items-center gap-3 rounded-xl bg-yellow-50 border border-yellow-200 px-5 py-4 text-sm text-yellow-800">
          <AlertCircle size={18} className="shrink-0 text-yellow-600" />
          Connect a Stellar wallet to receive payouts.
          <Link href="/dashboard/settings" className="ml-auto font-medium underline">Connect wallet →</Link>
        </div>
      )}

      {/* Active Contracts */}
      <h2 className="mb-4 text-lg font-semibold text-gray-800">Contracts</h2>
      {contracts.length === 0 ? (
        <div className="rounded-xl border bg-white p-8 text-center text-gray-400">
          <Briefcase size={36} className="mx-auto mb-3" />
          <p>No contracts yet. Browse jobs or create a service package to get started.</p>
          <div className="mt-4 flex justify-center gap-3">
            <Link href="/jobs" className="rounded-lg bg-gold px-4 py-2 text-sm text-surface-base hover:bg-gold-dark transition-colors">Browse Jobs</Link>
            <Link href="/freelance/packages/new" className="rounded-lg border px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 transition-colors">Create Package</Link>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {contracts.map(c => <ContractRow key={c.id} contract={c} />)}
        </div>
      )}

      {/* Payout history */}
      {earnings && earnings.payouts.length > 0 && (
        <>
          <h2 className="mb-4 mt-10 text-lg font-semibold text-gray-800">Payout History</h2>
          <div className="overflow-hidden rounded-xl border bg-white">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-xs text-gray-500">
                <tr>
                  <th className="px-4 py-3 text-left">Contract</th>
                  <th className="px-4 py-3 text-right">Amount</th>
                  <th className="px-4 py-3 text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {earnings.payouts.map((p, i) => (
                  <tr key={i}>
                    <td className="px-4 py-3 text-gray-700">{p.contractTitle}</td>
                    <td className="px-4 py-3 text-right font-medium text-green-600">{p.amountXlm.toFixed(2)} XLM</td>
                    <td className="px-4 py-3 text-right text-gray-400">
                      {p.date ? new Date(p.date).toLocaleDateString() : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center gap-2 text-sm text-gray-500">
        {icon}
        {label}
      </div>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
    </div>
  );
}

function ContractRow({ contract }: { contract: Contract }) {
  const pending = contract.milestones.filter(m => m.status === "pending_review");
  return (
    <Link href={`/contracts/${contract.id}`} className="block rounded-xl border bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-semibold text-gray-900">{contract.title}</p>
          <p className="text-xs text-gray-400 mt-0.5">
            {contract.milestones.length} milestone{contract.milestones.length !== 1 ? "s" : ""} · {contract.totalXlm.toFixed(2)} XLM
          </p>
        </div>
        <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_COLOR[contract.status] ?? ""}`}>
          {contract.status}
        </span>
      </div>
      {pending.length > 0 && (
        <div className="mt-3 flex items-center gap-2 text-xs text-yellow-700 bg-yellow-50 rounded-lg px-3 py-2">
          <CheckCircle2 size={13} />
          {pending.length} milestone{pending.length !== 1 ? "s" : ""} awaiting your review
        </div>
      )}
    </Link>
  );
}
