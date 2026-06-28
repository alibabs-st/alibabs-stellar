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
        {/* 3. Trust bar — stats */}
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
