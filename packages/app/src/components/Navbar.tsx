"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Wallet, X, User, ChevronDown } from "lucide-react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { useAuth } from "@/context/AuthContext";
import { useWallet } from "@/context/WalletContext";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/workers", label: "Workers" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const { publicKey, network, isConnecting, connect, disconnect } = useWallet();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const shortAddress = publicKey ? `${publicKey.slice(0, 4)}…${publicKey.slice(-4)}` : null;

  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b border-blue-900/50 bg-[#0d1f3c]/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <Link href="/" className="text-3xl font-bold text-white tracking-tight">
            Ali<span className="text-blue-400">babs</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map(({ href, label }) => {
              const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "relative text-sm font-medium transition-colors",
                    isActive
                      ? "text-blue-300"
                      : "text-blue-100/70 hover:text-white"
                  )}
                >
                  {label}
                  {isActive && (
                    <span className="absolute -bottom-0.5 left-0 h-0.5 w-full rounded-full bg-blue-400" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Desktop actions */}
          <div className="hidden items-center gap-3 md:flex">
            <ThemeToggle />

            {/* Wallet */}
            {publicKey ? (
              <DropdownMenu.Root>
                <DropdownMenu.Trigger asChild>
                  <button className="flex items-center gap-1.5 rounded-lg border border-blue-700 bg-blue-900/40 px-3 py-1.5 text-sm font-medium text-blue-200 hover:bg-blue-800/60 transition-colors">
                    <Wallet size={15} />
                    {shortAddress}
                    {network && (
                      <span className={cn(
                        "rounded-full px-1.5 py-0.5 text-[10px] font-semibold uppercase",
                        network.toLowerCase().includes("test")
                          ? "bg-yellow-400/20 text-yellow-300"
                          : "bg-green-400/20 text-green-300"
                      )}>
                        {network.toLowerCase().includes("test") ? "testnet" : "mainnet"}
                      </span>
                    )}
                    <ChevronDown size={13} />
                  </button>
                </DropdownMenu.Trigger>
                <DropdownMenu.Portal>
                  <DropdownMenu.Content align="end" sideOffset={6} className="z-50 min-w-[180px] rounded-xl border border-blue-900 bg-[#0d1f3c] p-1 shadow-xl text-sm">
                    <div className="px-3 py-2 text-xs text-blue-300/60 font-mono break-all">{publicKey}</div>
                    <DropdownMenu.Separator className="my-1 h-px bg-blue-900/60" />
                    <DropdownMenu.Item onSelect={disconnect} className="cursor-pointer rounded-lg px-3 py-2 text-red-400 hover:bg-red-500/10 outline-none">
                      Disconnect Wallet
                    </DropdownMenu.Item>
                  </DropdownMenu.Content>
                </DropdownMenu.Portal>
              </DropdownMenu.Root>
            ) : (
              <button
                onClick={connect}
                disabled={isConnecting}
                className="flex items-center gap-1.5 rounded-lg border border-blue-700 bg-blue-900/40 px-3 py-1.5 text-sm font-medium text-blue-200 hover:bg-blue-800/60 disabled:opacity-60 transition-colors"
              >
                <Wallet size={15} />
                {isConnecting ? "Connecting…" : "Connect Wallet"}
              </button>
            )}

            {/* Auth */}
            {user ? (
              <DropdownMenu.Root>
                <DropdownMenu.Trigger asChild>
                  <button className="flex items-center gap-1.5 rounded-full border border-blue-700 bg-blue-900/40 px-3 py-1.5 text-sm font-medium text-blue-200 hover:bg-blue-800/60 transition-colors">
                    <User size={15} />
                    {user.firstName}
                    <ChevronDown size={13} />
                  </button>
                </DropdownMenu.Trigger>
                <DropdownMenu.Portal>
                  <DropdownMenu.Content align="end" sideOffset={6} className="z-50 min-w-[160px] rounded-xl border border-blue-900 bg-[#0d1f3c] p-1 shadow-xl text-sm">
                    <DropdownMenu.Item asChild>
                      <Link href="/dashboard" className="cursor-pointer rounded-lg px-3 py-2 text-blue-100 hover:bg-blue-800/60 outline-none block">Dashboard</Link>
                    </DropdownMenu.Item>
                    <DropdownMenu.Separator className="my-1 h-px bg-blue-900/60" />
                    <DropdownMenu.Item onSelect={logout} className="cursor-pointer rounded-lg px-3 py-2 text-red-400 hover:bg-red-500/10 outline-none">Logout</DropdownMenu.Item>
                  </DropdownMenu.Content>
                </DropdownMenu.Portal>
              </DropdownMenu.Root>
            ) : (
              <>
                <Link href="/auth/login" className="rounded-lg px-3 py-1.5 text-sm font-medium text-blue-200 hover:text-white hover:bg-blue-800/50 transition-colors">Login</Link>
                <Link href="/auth/register" className="rounded-lg bg-blue-500 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-400 transition-colors shadow-md shadow-blue-500/20">Register</Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex items-center justify-center rounded-md p-2 text-blue-200 hover:bg-blue-800/50 transition-colors"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden">
          <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="fixed right-0 top-0 z-50 h-full w-72 bg-[#0d1f3c] border-l border-blue-900/50 shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-blue-900/50">
              <span className="text-lg font-bold text-white">Ali<span className="text-blue-400">babs</span></span>
              <div className="flex items-center gap-1">
                <ThemeToggle />
                <button
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center rounded-md p-2 text-blue-200 hover:bg-blue-800/50"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map(({ href, label }) => {
                const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-blue-500/20 text-blue-300"
                        : "text-blue-100/70 hover:bg-blue-800/40 hover:text-white"
                    )}
                  >
                    {label}
                  </Link>
                );
              })}
              <div className="my-2 h-px bg-blue-900/50" />
              {publicKey ? (
                <button onClick={() => { disconnect(); setMobileOpen(false); }} className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 w-full text-left">
                  Disconnect Wallet
                </button>
              ) : (
                <button onClick={() => { connect(); setMobileOpen(false); }} disabled={isConnecting} className="flex items-center gap-3 rounded-xl border border-blue-700 px-4 py-3 text-sm font-medium text-blue-200 hover:bg-blue-800/40 disabled:opacity-60">
                  <Wallet size={16} />
                  {isConnecting ? "Connecting…" : "Connect Wallet"}
                </button>
              )}
              <div className="my-2 h-px bg-blue-900/50" />
              {user ? (
                <button onClick={() => { logout(); setMobileOpen(false); }} className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 w-full text-left">
                  Logout
                </button>
              ) : (
                <div className="flex flex-col gap-2 pt-1">
                  <Link href="/auth/login" onClick={() => setMobileOpen(false)} className="rounded-xl border border-blue-700 px-4 py-3 text-center text-sm font-medium text-blue-200 hover:bg-blue-800/40">Login</Link>
                  <Link href="/auth/register" onClick={() => setMobileOpen(false)} className="rounded-xl bg-blue-500 px-4 py-3 text-center text-sm font-medium text-white hover:bg-blue-400">Register</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
