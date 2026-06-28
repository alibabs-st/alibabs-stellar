import type { Metadata } from "next";
import "./globals.css";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: {
    default: "Alibabs — Find Skilled Workers Near You",
    template: "%s | Alibabs",
  },
  description:
    "Connect with trusted local tradespeople on a decentralised Stellar-powered platform.",
  keywords: ["skilled workers", "tradespeople", "Stellar", "blockchain", "local services"],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
