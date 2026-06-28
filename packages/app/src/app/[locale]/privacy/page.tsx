import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "Privacy Policy | Alibabs" };

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen px-4 py-16" style={{ background: "#05080f" }}>
        <div className="mx-auto max-w-2xl">
          <Link href="/" className="mb-8 inline-flex items-center gap-1.5 text-sm transition-colors hover:text-gold" style={{ color: "#a0b0cc" }}>
            ← Back to home
          </Link>
          <h1 className="text-3xl font-black text-white mb-2">Privacy Policy</h1>
          <p className="text-sm mb-10" style={{ color: "#5a6e8a" }}>Last updated: June 2026</p>

          {[
            { title: "1. Information We Collect", body: "We collect information you provide directly: name, email address, profile information, and wallet addresses. We also collect usage data such as pages visited and search queries to improve the platform." },
            { title: "2. How We Use Your Information", body: "We use your information to operate the platform, verify your identity, send transactional emails (account verification, password reset), and improve our service. We do not sell your personal data." },
            { title: "3. Blockchain Data", body: "Stellar wallet addresses and transaction data are stored on the public Stellar blockchain. This data is inherently public and cannot be deleted from the blockchain." },
            { title: "4. Data Sharing", body: "We share your information only as necessary to operate the platform — for example, showing your public profile to potential clients or workers. We do not share data with advertising networks." },
            { title: "5. Data Security", body: "We use industry-standard security practices including JWT authentication, Argon2 password hashing, and encrypted connections. No security system is perfect and we cannot guarantee absolute security." },
            { title: "6. Cookies", body: "We use cookies for authentication and session management. We do not use tracking or advertising cookies." },
            { title: "7. Your Rights", body: "You may request access to, correction of, or deletion of your personal data by contacting privacy@alibabs.app. Note that blockchain transaction data cannot be deleted." },
            { title: "8. Children", body: "Alibabs is not intended for users under 18 years of age. We do not knowingly collect data from minors." },
            { title: "9. Contact", body: "For privacy inquiries, contact privacy@alibabs.app" },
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
