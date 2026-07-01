import { Suspense } from 'react'
import { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Hero from '@/features/landing-page/Hero'
import Categories, { CategoriesSkeleton } from '@/features/landing-page/Categories'
import HowItWorks from '@/features/landing-page/HowItWorks'
import FeaturedWorkers, { FeaturedWorkersSkeleton } from '@/features/landing-page/FeaturedWorkers'
import Testimonials from '@/features/landing-page/Testimonials'
import SplashScreen from '@/components/SplashScreen'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3001'),
  title: 'Alibabs — Find Skilled Workers & Freelancers',
  description: 'A decentralised marketplace connecting verified tradespeople and global freelancers with clients. 0% platform fee. Paid on Stellar blockchain.',
  keywords: ['skilled workers', 'freelancers', 'plumber', 'electrician', 'carpenter', 'Stellar blockchain', 'decentralised marketplace'],
  openGraph: {
    title: 'Alibabs — Find Skilled Workers & Freelancers',
    description: 'A decentralised marketplace. 0% platform fee. Paid on Stellar.',
    type: 'website',
    url: process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3001',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Alibabs' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Alibabs — Find Skilled Workers & Freelancers',
    description: 'A decentralised marketplace. 0% platform fee. Paid on Stellar.',
    images: ['/og-image.png'],
  },
}

export default function HomePage() {
  return (
    <>
      <SplashScreen />
      <Navbar />
      <main>
        {/* 1. Hero — What it is + search */}
        <Hero />
        {/* 2. How it works — explain before browse */}
        <HowItWorks />
        {/* 3. Built on Stellar */}
        <StellarSection />
        {/* 4. Trust bar — stats */}
        <TrustBar />
        {/* 4. Categories — browse by trade */}
        <div className="min-h-[320px]">
          <Suspense fallback={<CategoriesSkeleton />}>
            <Categories />
          </Suspense>
        </div>
        {/* 5. Featured workers */}
        <div className="min-h-[520px]">
          <Suspense fallback={<FeaturedWorkersSkeleton />}>
            <FeaturedWorkers />
          </Suspense>
        </div>
        {/* 6. Testimonials */}
        <Testimonials />
        {/* 7. Final CTA */}
        <CtaBanner />
      </main>
      <Footer />
    </>
  )
}

function StellarSection() {
  const features = [
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
      ),
      title: "Soroban Smart Contracts",
      desc: "Payments are locked in auditable Soroban escrow contracts. Funds release automatically when work is verified — no disputes, no middlemen.",
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
        </svg>
      ),
      title: "3-Second Settlement",
      desc: "Workers get paid in XLM or USDC directly to their Stellar wallet. No banks, no delays — settlement in under 5 seconds anywhere in the world.",
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4.03 3-9 3S3 13.66 3 12"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/>
        </svg>
      ),
      title: "On-Chain Worker Registry",
      desc: "Every verified worker's credentials are recorded on the Stellar ledger. Reputation is portable, permanent, and owned by the worker.",
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
        </svg>
      ),
      title: "0% Platform Fee",
      desc: "Stellar's near-zero transaction costs mean we take nothing. Workers keep 100% of what they earn — only the Stellar network fee applies.",
    },
  ];

  return (
    <section className="relative px-4 py-24 overflow-hidden" style={{ background: "#05080f" }}>
      {/* Subtle glow */}
      <div className="pointer-events-none absolute inset-0" style={{
        background: "radial-gradient(ellipse 60% 40% at 50% 100%, rgba(251,191,36,0.06) 0%, transparent 70%)"
      }}/>

      <div className="relative mx-auto max-w-5xl">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-4 text-xs font-semibold uppercase tracking-widest"
            style={{ background: "rgba(251,191,36,0.08)", border: "1px solid rgba(251,191,36,0.2)", color: "#fbbf24" }}>
            <svg width="14" height="14" viewBox="0 0 32 32" fill="#fbbf24" aria-hidden="true">
              <path d="M23.5 10.5L9 17.5l1 2 14.5-7-1-2zM22.5 14.5L8 21.5l1 2 14.5-7-1-2z"/>
            </svg>
            Powered by Stellar
          </div>
          <h2 className="text-3xl font-black text-white sm:text-4xl">
            Real Infrastructure. Real Payments.
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-base" style={{ color: "#a0b0cc" }}>
            Alibabs is built natively on the Stellar network — not wrapped on top of it.
            Every payment, credential, and contract lives on-chain.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {features.map(({ icon, title, desc }) => (
            <div key={title} className="rounded-2xl p-6 transition-all hover:brightness-110"
              style={{ background: "#0c1220", border: "1px solid #1e2a42" }}>
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl"
                style={{ background: "rgba(251,191,36,0.08)", border: "1px solid rgba(251,191,36,0.15)" }}>
                {icon}
              </div>
              <h3 className="text-base font-bold text-white mb-2">{title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "#a0b0cc" }}>{desc}</p>
            </div>
          ))}
        </div>

        {/* Stellar network link */}
        <div className="mt-10 text-center">
          <a href="https://stellar.org" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-white"
            style={{ color: "#fbbf24" }}>
            Learn more about the Stellar network
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  const stats = [
    { value: "0%", label: "Platform fee" },
    { value: "3s", label: "Settlement time" },
    { value: "500+", label: "Verified workers" },
    { value: "On-chain", label: "Worker registry" },
  ];
  return (
    <section style={{ background: "#0c1220", borderTop: "1px solid #1e2a42", borderBottom: "1px solid #1e2a42" }}>
      <div className="mx-auto max-w-5xl px-4 py-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
        {stats.map(({ value, label }) => (
          <div key={label} className="flex flex-col items-center text-center gap-1">
            <span className="text-2xl font-black" style={{ color: "#fbbf24" }}>{value}</span>
            <span className="text-xs font-medium uppercase tracking-wider" style={{ color: "#a0b0cc" }}>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function CtaBanner() {
  return (
    <section
      className="relative overflow-hidden px-4 py-24 text-center"
      style={{ background: "linear-gradient(135deg, #1a0f00 0%, #2d1a00 50%, #0a0600 100%)" }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 60% 60% at 50% 100%, rgba(245,158,11,0.12) 0%, transparent 70%)" }}
      />
      <div className="relative mx-auto max-w-2xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest" style={{ color: "#f59e0b" }}>
          Get started today
        </p>
        <h2 className="text-3xl font-black text-white sm:text-4xl">
          Ready to Work Without Borders?
        </h2>
        <p className="mt-4 text-base" style={{ color: "#a0b0cc" }}>
          Join as a client to hire verified talent, or register as a worker to start earning directly — no middlemen, no platform fees.
        </p>
        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/auth/register"
            className="rounded-xl px-8 py-3.5 text-sm font-semibold text-[#05080f] transition-all hover:brightness-110"
            style={{ background: "linear-gradient(135deg, #fbbf24, #f59e0b)", boxShadow: "0 0 28px rgba(245,158,11,0.35)" }}
          >
            Create Free Account
          </Link>
          <Link
            href="/workers"
            className="rounded-xl px-8 py-3.5 text-sm font-medium transition-colors hover:bg-white/5"
            style={{ border: "1px solid rgba(251,191,36,0.3)", color: "#fbbf24" }}
          >
            Browse Workers
          </Link>
        </div>
        <p className="mt-6 text-xs" style={{ color: "#5a6e8a" }}>
          No credit card required · Payments on Stellar · Open source
        </p>
      </div>
    </section>
  );
}
