"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Wallet, X, ChevronDown } from "lucide-react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { useAuth } from "@/context/AuthContext";
import { useWallet } from "@/context/WalletContext";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/workers", label: "Workers" },
  { href: "/freelance", label: "Freelance" },
  { href: "/jobs", label: "Jobs" },
  { href: "/about", label: "About" },
];

const GOLD = "#f59e0b";
const GOLD_GRAD = "linear-gradient(135deg,#fbbf24,#f59e0b)";
const SURFACE = "#05080f";
const RAISED = "#0c1220";
const BORDER = "#1e2a42";
const T1 = "#eef2ff";
const T2 = "#a0b0cc";
const T3 = "#5a6e8a";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { publicKey, network, isConnecting, connect, disconnect } = useWallet();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const shortAddress = publicKey ? `${publicKey.slice(0, 4)}…${publicKey.slice(-4)}` : null;

  return (
    <>
      <nav className="sticky top-0 z-50 w-full backdrop-blur-md"
        style={{ background: `${SURFACE}ee`, borderBottom: `1px solid ${BORDER}` }}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">

          {/* Wordmark */}
          <Link href="/" className="flex items-center">
            <span className="text-2xl font-black tracking-tight leading-none">
              <span style={{ color: "#fbbf24" }}>A</span>
              <span className="text-white">li</span>
              <span style={{
                background: "linear-gradient(135deg, #fbbf24, #dc2626)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>babs</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map(({ href, label }) => {
              const active = pathname === href || (href !== "/" && pathname.startsWith(href));
              return (
                <Link key={href} href={href}
                  className={cn("relative rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    active ? "text-white" : "hover:text-white hover:bg-[#0f1628]")}
                  style={{ color: active ? T1 : T2 }}>
                  {label}
                  {active && (
                    <span className="absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full" style={{ background: GOLD }} />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Desktop actions */}
          <div className="hidden items-center gap-2 md:flex">
            <ThemeToggle />

            {/* Wallet */}
            {publicKey ? (
              <DropdownMenu.Root>
                <DropdownMenu.Trigger asChild>
                  <button className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors"
                    style={{ border: `1px solid #2d1f00`, background: "rgba(45,31,0,0.4)", color: "#fbbf24" }}>
                    <Wallet size={14} />
                    {shortAddress}
                    {network && (
                      <span className="rounded-full px-1.5 py-0.5 text-[10px] font-bold uppercase"
                        style={{ background: "rgba(245,158,11,0.15)", color: GOLD }}>
                        {network.toLowerCase().includes("test") ? "test" : "main"}
                      </span>
                    )}
                    <ChevronDown size={12} style={{ color: T3 }} />
                  </button>
                </DropdownMenu.Trigger>
                <DropdownMenu.Portal>
                  <DropdownMenu.Content align="end" sideOffset={6}
                    className="z-50 min-w-[200px] rounded-xl p-1.5 shadow-2xl text-sm"
                    style={{ background: RAISED, border: `1px solid ${BORDER}` }}>
                    <div className="px-3 py-2 text-[11px] font-mono break-all" style={{ color: T3 }}>{publicKey}</div>
                    <DropdownMenu.Separator className="my-1 h-px" style={{ background: BORDER }} />
                    <DropdownMenu.Item onSelect={disconnect}
                      className="cursor-pointer rounded-lg px-3 py-2 text-red-400 hover:bg-red-500/10 outline-none">
                      Disconnect
                    </DropdownMenu.Item>
                  </DropdownMenu.Content>
                </DropdownMenu.Portal>
              </DropdownMenu.Root>
            ) : (
              <button onClick={connect} disabled={isConnecting}
                className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors disabled:opacity-50"
                style={{ border: "1px solid #2d1f00", background: "rgba(45,31,0,0.4)", color: "#fbbf24" }}>
                <Wallet size={14} />
                Connect Wallet
              </button>
            )}

            {/* Auth */}
            {user ? (
              <DropdownMenu.Root>
                <DropdownMenu.Trigger asChild>
                  <button className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors"
                    style={{ border: `1px solid ${BORDER}`, background: RAISED, color: T1 }}>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold text-[#05080f]"
                      style={{ background: GOLD_GRAD }}>
                      {user.firstName[0]}
                    </span>
                    {user.firstName}
                    <ChevronDown size={12} style={{ color: T3 }} />
                  </button>
                </DropdownMenu.Trigger>
                <DropdownMenu.Portal>
                  <DropdownMenu.Content align="end" sideOffset={6}
                    className="z-50 min-w-[160px] rounded-xl p-1.5 shadow-2xl text-sm"
                    style={{ background: RAISED, border: `1px solid ${BORDER}` }}>
                    <DropdownMenu.Item asChild>
                      <Link href="/dashboard"
                        className="cursor-pointer rounded-lg px-3 py-2 outline-none block hover:bg-[#0f1628]"
                        style={{ color: T1 }}>
                        Dashboard
                      </Link>
                    </DropdownMenu.Item>
                    <DropdownMenu.Separator className="my-1 h-px" style={{ background: BORDER }} />
                    <DropdownMenu.Item onSelect={logout}
                      className="cursor-pointer rounded-lg px-3 py-2 text-red-400 hover:bg-red-500/10 outline-none">
                      Logout
                    </DropdownMenu.Item>
                  </DropdownMenu.Content>
                </DropdownMenu.Portal>
              </DropdownMenu.Root>
            ) : (
              <>
                <Link href="/auth/login"
                  className="rounded-lg px-3 py-1.5 text-sm font-medium transition-colors hover:text-white hover:bg-[#0f1628]"
                  style={{ color: T2 }}>
                  Login
                </Link>
                <Link href="/auth/register"
                  className="rounded-lg px-3 py-1.5 text-sm font-semibold text-[#05080f] transition-all hover:brightness-110 shadow-lg"
                  style={{ background: GOLD_GRAD, boxShadow: "0 0 16px rgba(245,158,11,0.30)" }}>
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setMobileOpen(true)} aria-label="Open menu"
            className="flex items-center justify-center rounded-lg p-2 transition-colors md:hidden hover:bg-[#0f1628]"
            style={{ color: T2 }}>
            <Menu size={20} />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden">
          <div className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="fixed right-0 top-0 z-50 flex h-full w-72 flex-col shadow-2xl"
            style={{ background: SURFACE, borderLeft: `1px solid ${BORDER}` }}>
            <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: `1px solid ${BORDER}` }}>
              <span className="text-lg font-black tracking-tight leading-none">
                <span style={{ color: "#fbbf24" }}>A</span>
                <span className="text-white">li</span>
                <span style={{
                  background: "linear-gradient(135deg, #fbbf24, #dc2626)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}>babs</span>
              </span>
              <div className="flex items-center gap-1">
                <ThemeToggle />
                <button onClick={() => setMobileOpen(false)} className="rounded-lg p-2 hover:bg-[#0f1628]" style={{ color: T2 }}>
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4">
              {NAV_LINKS.map(({ href, label }) => {
                const active = pathname === href || (href !== "/" && pathname.startsWith(href));
                return (
                  <Link key={href} href={href} onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-4 py-3 text-sm font-medium transition-colors"
                    style={{
                      background: active ? "rgba(245,158,11,0.12)" : "transparent",
                      color: active ? "#fbbf24" : T2,
                    }}>
                    {label}
                  </Link>
                );
              })}

              <div className="my-2 h-px" style={{ background: BORDER }} />

              {publicKey ? (
                <button onClick={() => { disconnect(); setMobileOpen(false); }}
                  className="rounded-xl px-4 py-3 text-left text-sm text-red-400 hover:bg-[#0f1628]">
                  Disconnect Wallet
                </button>
              ) : (
                <button onClick={() => { connect(); setMobileOpen(false); }} disabled={isConnecting}
                  className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium disabled:opacity-50"
                  style={{ border: "1px solid #2d1f00", color: "#fbbf24" }}>
                  <Wallet size={15} />
                  Connect Wallet
                </button>
              )}

              <div className="my-2 h-px" style={{ background: BORDER }} />

              {user ? (
                <>
                  <Link href="/dashboard" onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-4 py-3 text-sm hover:bg-[#0f1628]" style={{ color: T1 }}>
                    Dashboard
                  </Link>
                  <button onClick={() => { logout(); setMobileOpen(false); }}
                    className="rounded-xl px-4 py-3 text-left text-sm text-red-400 hover:bg-[#0f1628]">
                    Logout
                  </button>
                </>
              ) : (
                <div className="flex flex-col gap-2">
                  <Link href="/auth/login" onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-4 py-3 text-center text-sm font-medium hover:bg-[#0f1628] transition-colors"
                    style={{ border: `1px solid ${BORDER}`, color: T2 }}>
                    Login
                  </Link>
                  <Link href="/auth/register" onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-4 py-3 text-center text-sm font-semibold text-[#05080f] hover:brightness-110 transition-all"
                    style={{ background: GOLD_GRAD }}>
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
