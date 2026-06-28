"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { CheckCircle2, Clock, AlertCircle, Loader2 } from "lucide-react";
import { getContract, completeMilestone, approveMilestone } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import type { Contract, Milestone } from "@/types";

const MILESTONE_LABELS: Record<string, { label: string; color: string }> = {
  pending:        { label: "Pending",        color: "bg-gray-100 text-gray-500" },
  in_progress:    { label: "In Progress",    color: "bg-gold-muted text-gold" },
  pending_review: { label: "Pending Review", color: "bg-yellow-100 text-yellow-700" },
  approved:       { label: "Approved",       color: "bg-green-100 text-green-700" },
  disputed:       { label: "Disputed",       color: "bg-red-100 text-red-600" },
};

export default function ContractPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [contract, setContract] = useState<Contract | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = () => {
    setLoading(true);
    getContract(id)
      .then(r => setContract(r.data))
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(load, [id]);

  const handleComplete = async (milestoneId: string) => {
    setActionId(milestoneId);
    try { await completeMilestone(milestoneId); load(); }
    catch (e: unknown) { setError(e instanceof Error ? e.message : "Error"); }
    finally { setActionId(null); }
  };

  const handleApprove = async (milestoneId: string) => {
    setActionId(milestoneId);
    try { await approveMilestone(milestoneId); load(); }
    catch (e: unknown) { setError(e instanceof Error ? e.message : "Error"); }
    finally { setActionId(null); }
  };

  if (loading) return (
    <div className="flex min-h-screen items-center justify-center">
      <Loader2 size={32} className="animate-spin text-gold" />
    </div>
  );

  if (error || !contract) return (
    <div className="mx-auto max-w-2xl px-4 py-12 text-center text-red-600">{error ?? "Contract not found"}</div>
  );

  const isWorkerOwner = contract.worker?.id === user?.id;
  const isClient = contract.clientId === user?.id;

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <div className="mb-2 flex items-center gap-3">
        <h1 className="text-2xl font-bold text-gray-900">{contract.title}</h1>
        <span className={`rounded-full px-3 py-0.5 text-sm font-medium ${
          contract.status === "active" ? "bg-gold-muted text-gold"
          : contract.status === "completed" ? "bg-green-100 text-green-700"
          : "bg-gray-100 text-gray-500"
        }`}>{contract.status}</span>
      </div>
      <p className="mb-8 text-sm text-gray-400">
        Total: {contract.totalXlm.toFixed(2)} XLM · {contract.milestones.length} milestone{contract.milestones.length !== 1 ? "s" : ""}
        {contract.job && <> · Job: {contract.job.title}</>}
      </p>

      <div className="space-y-4">
        {contract.milestones.map((m, i) => (
          <MilestoneCard
            key={m.id}
            milestone={m}
            index={i + 1}
            isWorker={isWorkerOwner}
            isClient={isClient}
            loading={actionId === m.id}
            onComplete={() => handleComplete(m.id)}
            onApprove={() => handleApprove(m.id)}
          />
        ))}
      </div>
    </div>
  );
}

function MilestoneCard({
  milestone, index, isWorker, isClient, loading, onComplete, onApprove
}: {
  milestone: Milestone;
  index: number;
  isWorker: boolean;
  isClient: boolean;
  loading: boolean;
  onComplete: () => void;
  onApprove: () => void;
}) {
  const lbl = MILESTONE_LABELS[milestone.status] ?? MILESTONE_LABELS.pending;
  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-semibold text-gray-900">#{index} {milestone.title}</p>
          {milestone.description && <p className="mt-0.5 text-sm text-gray-500">{milestone.description}</p>}
          <p className="mt-1 text-xs text-gray-400">
            {milestone.amountXlm.toFixed(2)} XLM
            {milestone.dueDate && <> · Due {new Date(milestone.dueDate).toLocaleDateString()}</>}
          </p>
        </div>
        <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${lbl.color}`}>{lbl.label}</span>
      </div>

      {/* Worker action: mark complete */}
      {isWorker && ["pending", "in_progress"].includes(milestone.status) && (
        <button
          onClick={onComplete}
          disabled={loading}
          className="mt-4 flex items-center gap-2 rounded-lg bg-gold px-4 py-2 text-sm font-medium text-surface-base hover:bg-gold-dark disabled:opacity-60 transition-colors"
        >
          {loading ? <Loader2 size={14} className="animate-spin" /> : <CheckCircle2 size={14} />}
          Mark as Complete
        </button>
      )}

      {/* Client action: approve */}
      {isClient && milestone.status === "pending_review" && (
        <div className="mt-4 flex items-center gap-3">
          <button
            onClick={onApprove}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-60 transition-colors"
          >
            {loading ? <Loader2 size={14} className="animate-spin" /> : <CheckCircle2 size={14} />}
            Approve & Release Payment
          </button>
        </div>
      )}

      {milestone.status === "approved" && (
        <div className="mt-3 flex items-center gap-2 text-xs text-green-600">
          <CheckCircle2 size={13} />
          Approved {milestone.approvedAt ? new Date(milestone.approvedAt).toLocaleDateString() : ""}
        </div>
      )}
    </div>
  );
}
