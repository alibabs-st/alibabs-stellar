"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Search, Wallet, User } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

const BOTTOM_NAV_ITEMS = [
  { href: "/", label: "Discover", icon: Compass },
  { href: "/workers", label: "Search", icon: Search },
  { href: "/wallet", label: "Wallet", icon: Wallet },
  { href: "/profile", label: "Profile", icon: User },
];

export default function BottomNav() {
  const pathname = usePathname();
  const { user } = useAuth();

  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-40 backdrop-blur-md safe-area-pb"
      style={{ background: "rgba(5,8,15,0.95)", borderTop: "1px solid #1e2a42" }}
      role="navigation"
      aria-label="Mobile navigation"
    >
      <div className="flex items-stretch">
        {BOTTOM_NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className="flex flex-1 flex-col items-center justify-center gap-1 py-2 min-h-[56px] text-xs font-medium transition-all duration-200"
              style={{
                color: isActive ? "#fbbf24" : "#5a6e8a",
                background: isActive ? "rgba(245,158,11,0.06)" : "transparent",
              }}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon
                size={22}
                strokeWidth={isActive ? 2.5 : 1.75}
              />
              <span className="text-[10px]">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
