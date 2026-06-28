import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "Terms of Service | Alibabs" };

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen px-4 py-16" style={{ background: "#05080f" }}>
        <div className="mx-auto max-w-2xl">
          <Link href="/" className="mb-8 inline-flex items-center gap-1.5 text-sm transition-colors hover:text-gold" style={{ color: "#a0b0cc" }}>
            ← Back to home
          </Link>
          <h1 className="text-3xl font-black text-white mb-2">Terms of Service</h1>
          <p className="text-sm mb-10" style={{ color: "#5a6e8a" }}>Last updated: June 2026</p>

          {[
            { title: "1. Acceptance of Terms", body: "By accessing or using Alibabs, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the platform." },
            { title: "2. Platform Description", body: "Alibabs is a decentralised marketplace that facilitates connections between clients and workers. All payments are processed via Stellar blockchain smart contracts. Alibabs does not hold client funds — escrow is managed by Soroban smart contracts." },
            { title: "3. User Accounts", body: "You are responsible for maintaining the security of your account credentials. Alibabs uses email OTP verification to protect accounts. You may not use another person's account or share your account credentials." },
            { title: "4. Worker Listings", body: "Tradesperson listings are created by trusted community curators. Freelancer profiles are self-registered. Alibabs reserves the right to remove listings that violate these terms or community standards." },
            { title: "5. Payments and Escrow", body: "Payments are processed on the Stellar blockchain. Once funds are placed in escrow they are governed by the smart contract terms. Alibabs has no ability to reverse blockchain transactions. Disputes are handled through our arbitration process." },
            { title: "6. Prohibited Activities", body: "You may not use Alibabs for illegal activities, fraud, impersonation, spam, or any activity that harms other users. Violations may result in immediate account termination." },
            { title: "7. Limitation of Liability", body: "Alibabs is provided as-is. We are not liable for any losses arising from use of the platform, including losses from smart contract bugs, blockchain network issues, or disputes between users." },
            { title: "8. Changes to Terms", body: "We may update these terms at any time. Continued use of the platform after changes constitutes acceptance of the new terms." },
            { title: "9. Contact", body: "For questions about these terms, contact us at legal@alibabs.app" },
          ].map(({ title, body }) => (
            <section key={title} className="mb-8">
              <h2 className="text-base font-bold text-white mb-2">{title}</h2>
              <p className="text-sm leading-relaxed" style={{ color: "#a0b0cc" }}>{body}</p>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
