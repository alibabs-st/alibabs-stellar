"use client";

import { X, ExternalLink } from "lucide-react";

export interface WalletOption {
  id: "freighter" | "lobstr" | "xbull" | "rabet";
  name: string;
  description: string;
  icon: string;
  installUrl: string;
}

export const WALLET_OPTIONS: WalletOption[] = [
  {
    id: "freighter",
    name: "Freighter",
    description: "Official Stellar browser extension",
    icon: "🚀",
    installUrl: "https://www.freighter.app",
  },
  {
    id: "lobstr",
    name: "Lobstr",
    description: "Most popular Stellar wallet",
    icon: "🦞",
    installUrl: "https://lobstr.co",
  },
  {
    id: "xbull",
    name: "xBull",
    description: "Open-source Stellar wallet",
    icon: "🐂",
    installUrl: "https://xbull.app",
  },
  {
    id: "rabet",
    name: "Rabet",
    description: "Stellar browser extension wallet",
    icon: "🔷",
    installUrl: "https://rabet.io",
  },
];

interface Props {
  onSelect: (wallet: WalletOption) => void;
  onClose: () => void;
  connecting: string | null;
}

export default function WalletPicker({ onSelect, onClose, connecting }: Props) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-sm rounded-2xl p-6 shadow-2xl"
        style={{ background: "#0c1220", border: "1px solid #1e2a42" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white">Connect Wallet</h2>
            <p className="text-xs mt-0.5" style={{ color: "#a0b0cc" }}>
              Choose a Stellar-compatible wallet
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1.5 transition-colors hover:bg-white/10"
            style={{ color: "#5a6e8a" }}
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>

        {/* Wallet list */}
        <div className="flex flex-col gap-2">
          {WALLET_OPTIONS.map((wallet) => {
            const isConnecting = connecting === wallet.id;
            return (
              <button
                key={wallet.id}
                onClick={() => onSelect(wallet)}
                disabled={!!connecting}
                className="flex items-center gap-4 rounded-xl px-4 py-3.5 text-left transition-all disabled:opacity-50"
                style={{
                  border: "1px solid #1e2a42",
                  background: isConnecting ? "rgba(245,158,11,0.08)" : "#0f1628",
                }}
                onMouseEnter={(e) => {
                  if (!connecting) e.currentTarget.style.borderColor = "rgba(245,158,11,0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#1e2a42";
                }}
              >
                <span className="text-2xl w-8 text-center">{wallet.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-white text-sm">{wallet.name}</p>
                  <p className="text-xs truncate" style={{ color: "#a0b0cc" }}>{wallet.description}</p>
                </div>
                {isConnecting ? (
                  <span className="text-xs font-medium" style={{ color: "#f59e0b" }}>
                    Connecting…
                  </span>
                ) : (
                  <ExternalLink size={14} style={{ color: "#5a6e8a" }} />
                )}
              </button>
            );
          })}
        </div>

        <p className="mt-4 text-center text-xs" style={{ color: "#5a6e8a" }}>
          Don&apos;t have a wallet?{" "}
          <a
            href="https://www.stellar.org/learn/wallets"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-gold transition-colors"
            style={{ color: "#a0b0cc" }}
          >
            Learn more
          </a>
        </p>
      </div>
    </div>
  );
}
