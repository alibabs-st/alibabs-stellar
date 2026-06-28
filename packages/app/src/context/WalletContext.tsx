"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import WalletPicker, {
  WALLET_OPTIONS,
  type WalletOption,
} from "@/components/WalletPicker";

const STORAGE_KEY = "alibabs_wallet";
const STORAGE_WALLET_ID = "alibabs_wallet_id";

interface WalletContextValue {
  publicKey: string | null;
  network: string | null;
  walletId: string | null;
  isConnected: boolean;
  isConnecting: boolean;
  connect: () => void;
  disconnect: () => void;
}

const WalletContext = createContext<WalletContextValue>({
  publicKey: null,
  network: null,
  walletId: null,
  isConnected: false,
  isConnecting: false,
  connect: () => {},
  disconnect: () => {},
});

// ── Per-wallet connector logic ────────────────────────────────────────────────

async function connectFreighter(): Promise<{ address: string; network: string }> {
  const { isConnected, requestAccess, getAddress, getNetwork } =
    await import("@stellar/freighter-api");
  const connected = await isConnected();
  if (!connected.isConnected) {
    window.open("https://www.freighter.app", "_blank");
    throw new Error("Freighter not installed");
  }
  await requestAccess();
  const { address } = await getAddress();
  const { network } = await getNetwork();
  return { address, network };
}

async function connectLobstr(): Promise<{ address: string; network: string }> {
  const win = window as any;
  // Lobstr injects window.lobstr
  if (!win.lobstr) {
    window.open("https://lobstr.co/au2/downloads", "_blank");
    throw new Error("Lobstr not installed");
  }
  const { publicKey } = await win.lobstr.connect();
  return { address: publicKey, network: win.lobstr.network ?? "PUBLIC" };
}

async function connectXbull(): Promise<{ address: string; network: string }> {
  const win = window as any;
  // xBull injects window.xBullSDK
  if (!win.xBullSDK) {
    window.open("https://xbull.app", "_blank");
    throw new Error("xBull not installed");
  }
  const publicKey: string = await win.xBullSDK.connect();
  return { address: publicKey, network: "PUBLIC" };
}

async function connectRabet(): Promise<{ address: string; network: string }> {
  const win = window as any;
  // Rabet injects window.rabet
  if (!win.rabet) {
    window.open("https://rabet.io", "_blank");
    throw new Error("Rabet not installed");
  }
  const { publicKey, network } = await win.rabet.connect();
  return { address: publicKey, network: network ?? "PUBLIC" };
}

const CONNECTORS: Record<WalletOption["id"], () => Promise<{ address: string; network: string }>> = {
  freighter: connectFreighter,
  lobstr: connectLobstr,
  xbull: connectXbull,
  rabet: connectRabet,
};

// ── Provider ──────────────────────────────────────────────────────────────────

export function WalletProvider({ children }: { children: ReactNode }) {
  const [publicKey, setPublicKey] = useState<string | null>(null);
  const [network, setNetwork] = useState<string | null>(null);
  const [walletId, setWalletId] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectingWallet, setConnectingWallet] = useState<string | null>(null);
  const [showPicker, setShowPicker] = useState(false);

  // Restore session on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    const storedWalletId = localStorage.getItem(STORAGE_WALLET_ID);
    if (!stored) return;
    setPublicKey(stored);
    setWalletId(storedWalletId);
    // Optimistic restore — no re-verify needed for UX speed
  }, []);

  const handleWalletSelect = useCallback(async (wallet: WalletOption) => {
    setConnectingWallet(wallet.id);
    setIsConnecting(true);
    try {
      const connector = CONNECTORS[wallet.id];
      const { address, network: net } = await connector();
      setPublicKey(address);
      setNetwork(net);
      setWalletId(wallet.id);
      localStorage.setItem(STORAGE_KEY, address);
      localStorage.setItem(STORAGE_WALLET_ID, wallet.id);
      setShowPicker(false);
    } catch (err) {
      console.error(`[WalletContext] ${wallet.name} connect error:`, err);
    } finally {
      setConnectingWallet(null);
      setIsConnecting(false);
    }
  }, []);

  const connect = useCallback(() => {
    setShowPicker(true);
  }, []);

  const disconnect = useCallback(() => {
    setPublicKey(null);
    setNetwork(null);
    setWalletId(null);
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(STORAGE_WALLET_ID);
  }, []);

  return (
    <WalletContext.Provider
      value={{ publicKey, network, walletId, isConnected: !!publicKey, isConnecting, connect, disconnect }}
    >
      {children}
      {showPicker && (
        <WalletPicker
          onSelect={handleWalletSelect}
          onClose={() => setShowPicker(false)}
          connecting={connectingWallet}
        />
      )}
    </WalletContext.Provider>
  );
}

export const useWallet = () => useContext(WalletContext);
