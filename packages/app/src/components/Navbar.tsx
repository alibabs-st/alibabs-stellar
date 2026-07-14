"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, Wallet, X, ChevronDown, Zap } from "lucide-react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { useAuth } from "@/context/AuthContext";
import { useWallet } from "@/context/WalletContext";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/workers", label: "Workers" },
  { href: "/freelance", label: "Freelance" },
  { href: "/jobs", label: "Jobs" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const { publicKey, network, isConnecting, connect, disconnect } = useWallet();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const shortAddress = publicKey
    ? `${publicKey.slice(0, 4)}…${publicKey.slice(-4)}`
    : null;

  const isActive = (href: string) =>
    href === "/" ? pathname === href : pathname.startsWith(href);

  return (
    <>
      {/* ── Desktop nav ─────────────────────────────────────────────────── */}
      <nav
        className="sticky top-0 z-50 w-full transition-all duration-300"
        style={{
          background: scrolled
            ? "rgba(18,9,0,0.88)"
            : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(245,158,11,0.1)"
            : "1px solid transparent",
        }}
      >
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-6">

          {/* Wordmark */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg"
              style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)", boxShadow: "0 0 14px rgba(245,158,11,0.5)" }}
            >
              <Zap size={16} fill="#05080f" stroke="none" />
            </span>
            <span className="text-[19px] font-black tracking-tight text-white leading-none">
              Ali<span style={{ color: "#f59e0b" }}>babs</span>
            </span>
          </Link>

          {/* Centre links */}
          <div className="hidden md:flex items-center gap-1 rounded-2xl px-1.5 py-1.5"
            style={{
              background: scrolled ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.25)",
              border: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid rgba(245,158,11,0.12)",
            }}
          >
            {NAV_LINKS.map(({ href, label }) => {
              const active = isActive(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className="relative rounded-xl px-4 py-2 text-sm font-medium transition-all duration-150"
                  style={{
                    color: active ? "#fff" : "rgba(251,191,36,0.7)",
                    background: active ? "rgba(245,158,11,0.15)" : "transparent",
                  }}
                >
                  {active && (
                    <span
                      className="absolute inset-x-3 bottom-1 h-[2px] rounded-full"
                      style={{ background: "linear-gradient(90deg,#fbbf24,#f59e0b)" }}
                    />
                  )}
                  {label}
                </Link>
              );
            })}
          </div>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-2">

            {/* Testnet badge */}
            {process.env.NEXT_PUBLIC_STELLAR_NETWORK?.toLowerCase().includes("test") && (
              <span
                className="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide"
                style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.2)", color: "#f59e0b" }}
              >
                Testnet
              </span>
            )}

            {/* Wallet button */}
            {publicKey ? (
              <DropdownMenu.Root>
                <DropdownMenu.Trigger asChild>
                  <button
                    className="flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium transition-all hover:brightness-110"
                    style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.25)", color: "#fbbf24" }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    {shortAddress}
                    <ChevronDown size={11} className="opacity-60" />
                  </button>
                </DropdownMenu.Trigger>
                <DropdownMenu.Portal>
                  <DropdownMenu.Content
                    align="end"
                    sideOffset={8}
                    className="z-50 min-w-[220px] rounded-2xl p-2 shadow-2xl text-[13px]"
                    style={{ background: "#0c1220", border: "1px solid rgba(255,255,255,0.08)" }}
                  >
                    <div className="px-3 py-2.5 rounded-xl mb-1" style={{ background: "rgba(245,158,11,0.06)" }}>
                      <p className="text-[10px] uppercase tracking-widest mb-0.5" style={{ color: "#5a6e8a" }}>Connected wallet</p>
                      <p className="font-mono text-[11px] break-all" style={{ color: "#a0b0cc" }}>{publicKey}</p>
                    </div>
                    {network && (
                      <div className="px-3 py-1.5 flex items-center justify-between">
                        <span style={{ color: "#5a6e8a" }}>Network</span>
                        <span className="font-medium" style={{ color: "#fbbf24" }}>
                          {network.toLowerCase().includes("test") ? "Testnet" : "Mainnet"}
                        </span>
                      </div>
                    )}
                    <DropdownMenu.Separator className="my-1.5 h-px mx-2" style={{ background: "rgba(255,255,255,0.06)" }} />
                    <DropdownMenu.Item
                      onSelect={disconnect}
                      className="cursor-pointer rounded-xl px-3 py-2 text-red-400 outline-none transition-colors hover:bg-red-500/10"
                    >
                      Disconnect wallet
                    </DropdownMenu.Item>
                  </DropdownMenu.Content>
                </DropdownMenu.Portal>
              </DropdownMenu.Root>
            ) : (
              <button
                onClick={connect}
                disabled={isConnecting}
                className="flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium transition-all hover:brightness-110 disabled:opacity-50"
                style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.25)", color: "#fbbf24" }}
              >
                <Wallet size={13} />
                {isConnecting ? "Connecting…" : "Connect Wallet"}
              </button>
            )}

            {/* Auth */}
            {user ? (
              <DropdownMenu.Root>
                <DropdownMenu.Trigger asChild>
                  <button
                    className="flex items-center gap-2 rounded-xl pl-2 pr-3.5 py-1.5 text-sm font-medium transition-all hover:brightness-110"
                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "#eef2ff" }}
                  >
                    <span
                      className="flex h-6 w-6 items-center justify-center rounded-lg text-[11px] font-black text-[#05080f]"
                      style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)" }}
                    >
                      {user.firstName[0]}
                    </span>
                    {user.firstName}
                    <ChevronDown size={11} className="opacity-40" />
                  </button>
                </DropdownMenu.Trigger>
                <DropdownMenu.Portal>
                  <DropdownMenu.Content
                    align="end"
                    sideOffset={8}
                    className="z-50 min-w-[160px] rounded-2xl p-2 shadow-2xl text-[13px]"
                    style={{ background: "#0c1220", border: "1px solid rgba(255,255,255,0.08)" }}
                  >
                    <div className="px-3 py-2 mb-1">
                      <p className="font-semibold text-white">{user.firstName} {user.lastName}</p>
                      <p className="text-[11px] mt-0.5" style={{ color: "#5a6e8a" }}>{user.email}</p>
                    </div>
                    <DropdownMenu.Separator className="my-1.5 h-px mx-2" style={{ background: "rgba(255,255,255,0.06)" }} />
                    <DropdownMenu.Item asChild>
                      <Link
                        href="/dashboard"
                        className="flex cursor-pointer rounded-xl px-3 py-2 outline-none transition-colors hover:bg-white/5"
                        style={{ color: "#eef2ff" }}
                      >
                        Dashboard
                      </Link>
                    </DropdownMenu.Item>
                    <DropdownMenu.Item asChild>
                      <Link
                        href="/dashboard/settings"
                        className="flex cursor-pointer rounded-xl px-3 py-2 outline-none transition-colors hover:bg-white/5"
                        style={{ color: "#a0b0cc" }}
                      >
                        Settings
                      </Link>
                    </DropdownMenu.Item>
                    <DropdownMenu.Separator className="my-1.5 h-px mx-2" style={{ background: "rgba(255,255,255,0.06)" }} />
                    <DropdownMenu.Item
                      onSelect={logout}
                      className="cursor-pointer rounded-xl px-3 py-2 text-red-400 outline-none transition-colors hover:bg-red-500/10"
                    >
                      Sign out
                    </DropdownMenu.Item>
                  </DropdownMenu.Content>
                </DropdownMenu.Portal>
              </DropdownMenu.Root>
            ) : (
              <div className="flex items-center gap-1.5">
                <Link
                  href="/auth/login"
                  className="rounded-xl px-4 py-2 text-sm font-medium transition-all hover:text-white hover:bg-white/5"
                  style={{ color: "rgba(251,191,36,0.7)" }}
                >
                  Login
                </Link>
                <Link
                  href="/auth/register"
                  className="rounded-xl px-5 py-2 text-sm font-semibold text-[#05080f] transition-all hover:brightness-110"
                  style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)", boxShadow: "0 0 16px rgba(245,158,11,0.25)" }}
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="flex md:hidden items-center justify-center rounded-xl p-2 transition-colors hover:bg-white/5"
            style={{ color: "#fbbf24", border: "1px solid rgba(245,158,11,0.2)" }}
          >
            <Menu size={18} />
          </button>
        </div>
      </nav>

      {/* ── Mobile drawer ────────────────────────────────────────────────── */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm md:hidden"
            onClick={() => setMobileOpen(false)}
          />
          <div
            className="fixed right-0 top-0 z-50 flex h-full w-72 flex-col md:hidden"
            style={{ background: "#080e1a", borderLeft: "1px solid rgba(255,255,255,0.06)" }}
          >
            {/* Drawer header */}
            <div
              className="flex items-center justify-between px-5 py-4"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
            >
              <Link href="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-2">
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-lg"
                  style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)" }}
                >
                  <Zap size={14} fill="#05080f" stroke="none" />
                </span>
                <span className="text-[17px] font-black tracking-tight text-white">
                  Ali<span style={{ color: "#f59e0b" }}>babs</span>
                </span>
              </Link>
              <button
                onClick={() => setMobileOpen(false)}
                className="rounded-xl p-2 transition-colors hover:bg-white/5"
                style={{ color: "#a0b0cc" }}
              >
                <X size={17} />
              </button>
            </div>

            {/* Nav links */}
            <div className="flex flex-1 flex-col overflow-y-auto px-3 py-4 gap-0.5">
              {NAV_LINKS.map(({ href, label }) => {
                const active = isActive(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-4 py-3 text-sm font-medium transition-all"
                    style={{
                      background: active ? "rgba(245,158,11,0.1)" : "transparent",
                      color: active ? "#fbbf24" : "rgba(160,176,204,0.85)",
                      borderLeft: active ? "2px solid #f59e0b" : "2px solid transparent",
                    }}
                  >
                    {label}
                  </Link>
                );
              })}

              <div className="my-3 h-px mx-1" style={{ background: "rgba(255,255,255,0.06)" }} />

              {/* Wallet */}
              {publicKey ? (
                <div className="rounded-xl px-4 py-3" style={{ background: "rgba(245,158,11,0.07)", border: "1px solid rgba(245,158,11,0.15)" }}>
                  <p className="text-[10px] uppercase tracking-widest mb-1" style={{ color: "#5a6e8a" }}>Connected</p>
                  <p className="font-mono text-xs mb-2" style={{ color: "#fbbf24" }}>{shortAddress}</p>
                  <button
                    onClick={() => { disconnect(); setMobileOpen(false); }}
                    className="text-xs text-red-400 hover:underline"
                  >
                    Disconnect
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => { connect(); setMobileOpen(false); }}
                  disabled={isConnecting}
                  className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium transition-all disabled:opacity-50 hover:brightness-110"
                  style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.2)", color: "#fbbf24" }}
                >
                  <Wallet size={14} />
                  {isConnecting ? "Connecting…" : "Connect Wallet"}
                </button>
              )}

              <div className="my-3 h-px mx-1" style={{ background: "rgba(255,255,255,0.06)" }} />

              {/* Auth */}
              {user ? (
                <div className="flex flex-col gap-0.5">
                  <div className="px-4 py-2 flex items-center gap-2">
                    <span
                      className="flex h-7 w-7 items-center justify-center rounded-lg text-xs font-black text-[#05080f]"
                      style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)" }}
                    >
                      {user.firstName[0]}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-white">{user.firstName} {user.lastName}</p>
                      <p className="text-[11px]" style={{ color: "#5a6e8a" }}>{user.email}</p>
                    </div>
                  </div>
                  <Link
                    href="/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-4 py-2.5 text-sm hover:bg-white/5 transition-colors"
                    style={{ color: "#eef2ff" }}
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={() => { logout(); setMobileOpen(false); }}
                    className="rounded-xl px-4 py-2.5 text-left text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                  >
                    Sign out
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <Link
                    href="/auth/login"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-4 py-3 text-center text-sm font-medium transition-colors hover:bg-white/5"
                    style={{ border: "1px solid rgba(255,255,255,0.08)", color: "#a0b0cc" }}
                  >
                    Login
                  </Link>
                  <Link
                    href="/auth/register"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-4 py-3 text-center text-sm font-semibold text-[#05080f] hover:brightness-110 transition-all"
                    style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)" }}
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}
