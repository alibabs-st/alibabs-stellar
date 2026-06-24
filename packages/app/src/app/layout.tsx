import type { Metadata } from "next";
import "./globals.css";
import type { ReactNode } from "react";
import { ThemeProvider } from "next-themes";
import { AuthProvider } from "@/context/AuthContext";
import { WalletProvider } from "@/context/WalletContext";
import LiveBackgroundClient from "@/components/LiveBackgroundClient";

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
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} storageKey="alibabs_theme">
          <LiveBackgroundClient />
          <AuthProvider>
            <WalletProvider>
              {children}
            </WalletProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
