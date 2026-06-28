import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About | Alibabs",
  description:
    "Alibabs is a decentralised global marketplace connecting skilled workers and freelancers with clients — verified on-chain, paid on Stellar.",
};

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Find the Right Worker",
    description:
      "Search by skill, category, location, or timezone. Browse verified tradespeople for local jobs or global freelancers for remote work — all in one place.",
  },
  {
    step: "02",
    title: "Hire with Confidence",
    description:
      "Every worker profile is community-curated or self-verified. Ratings, reviews, portfolios, and on-chain history give you the full picture before you commit.",
  },
  {
    step: "03",
    title: "Pay Directly On-Chain",
    description:
      "Payments are held in Stellar Soroban smart contract escrow and released milestone by milestone. No intermediary takes a cut — funds go straight to the worker.",
  },
];

const TECH = [
  {
    name: "Stellar",
    description:
      "A fast, low-cost public blockchain built for real-world payments. Alibabs uses Stellar to power escrow, tipping, and direct worker payouts with settlement in seconds.",
  },
  {
    name: "Soroban Smart Contracts",
    description:
      "Stellar's smart contract layer holds client funds in trustless escrow. Funds release automatically on milestone approval — no manual intervention, no platform risk.",
  },
  {
    name: "Community Curation",
    description:
      "Trusted curators verify and manage tradesperson listings. Freelancers self-register and build reputation through completed contracts and client reviews.",
  },
];

const VALUES = [
  {
    icon: "🔓",
    title: "No Gatekeepers",
    description:
      "No agency fees, no approval queues, no locked payment rails. Workers list their services and get paid directly.",
  },
  {
    icon: "🌍",
    title: "Borderless Work",
    description:
      "Hire a plumber down the street or a developer across the world. Alibabs handles both local trades and remote freelance on one platform.",
  },
  {
    icon: "🛡️",
    title: "Built-In Trust",
    description:
      "On-chain worker registration, milestone escrow, and community reviews create accountability without a central authority.",
  },
  {
    icon: "⚡",
    title: "Instant Settlement",
    description:
      "Stellar processes payments in 3-5 seconds with near-zero fees. Workers get paid when work is done — not days later.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen" style={{ background: "#05080f" }}>

        {/* Hero */}
        <section
          className="relative px-4 py-24 text-center overflow-hidden"
          style={{ background: "linear-gradient(135deg, #1a0f00 0%, #2d1a00 50%, #0a0600 100%)" }}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(ellipse 70% 60% at 50% 0%, rgba(245,158,11,0.14) 0%, transparent 70%)" }}
          />
          <div className="relative max-w-3xl mx-auto">
            <span
              className="inline-block mb-4 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest"
              style={{ background: "rgba(245,158,11,0.12)", border: "1px solid rgba(251,191,36,0.25)", color: "#fbbf24" }}
            >
              Decentralised · Borderless · Community-Powered
            </span>
            <h1 className="text-4xl font-black sm:text-5xl text-white leading-tight">
              Work Without{" "}
              <span style={{ color: "#f59e0b" }}>Borders</span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed max-w-2xl mx-auto" style={{ color: "rgba(251,191,36,0.6)" }}>
              Alibabs is a trustless marketplace connecting skilled workers and freelancers with
              clients around the world — verified by the community, paid on Stellar.
            </p>
          </div>
        </section>

        {/* Mission */}
        <section className="mx-auto max-w-3xl px-4 py-20 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#f59e0b" }}>
            Our Mission
          </p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Connecting Talent to Opportunity, Everywhere
          </h2>
          <p className="mt-6 text-base leading-relaxed" style={{ color: "#a0b0cc" }}>
            Hundreds of millions of skilled workers — electricians, carpenters, welders, developers,
            designers, writers — lack a reliable way to reach clients beyond their immediate network.
            Meanwhile, clients struggle to find vetted, trustworthy professionals without relying
            on expensive intermediaries that take 20–30% of every payment.
          </p>
          <p className="mt-4 text-base leading-relaxed" style={{ color: "#a0b0cc" }}>
            Alibabs removes the middleman entirely. Worker listings are anchored on-chain via
            Stellar Soroban smart contracts. Payments are held in trustless escrow and released
            directly to workers when milestones are approved. No platform skimming payments.
            No opaque review processes. Just transparent, community-verified work.
          </p>
        </section>

        {/* Values */}
        <section className="px-4 py-16" style={{ background: "#0c1220" }}>
          <div className="mx-auto max-w-5xl">
            <p className="text-center text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#f59e0b" }}>
              What We Stand For
            </p>
            <h2 className="text-center text-2xl font-bold text-white sm:text-3xl mb-12">
              Built on Four Principles
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {VALUES.map(({ icon, title, description }) => (
                <div
                  key={title}
                  className="rounded-2xl p-6 flex flex-col gap-3"
                  style={{ border: "1px solid #1e2a42", background: "#0f1628" }}
                >
                  <span className="text-3xl">{icon}</span>
                  <h3 className="font-semibold text-white">{title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "#a0b0cc" }}>{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="px-4 py-20">
          <div className="mx-auto max-w-5xl">
            <p className="text-center text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#f59e0b" }}>
              How It Works
            </p>
            <h2 className="text-center text-2xl font-bold text-white sm:text-3xl mb-14">
              From Search to Settlement
            </h2>
            <div className="grid gap-8 sm:grid-cols-3">
              {HOW_IT_WORKS.map(({ step, title, description }) => (
                <div
                  key={step}
                  className="rounded-2xl p-8"
                  style={{ border: "1px solid #1e2a42", background: "#0c1220" }}
                >
                  <span className="text-5xl font-black" style={{ color: "rgba(245,158,11,0.15)" }}>{step}</span>
                  <h3 className="mt-3 text-lg font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: "#a0b0cc" }}>{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Two Sides */}
        <section className="px-4 py-16" style={{ background: "#0c1220" }}>
          <div className="mx-auto max-w-4xl">
            <p className="text-center text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#f59e0b" }}>
              One Platform, Two Markets
            </p>
            <h2 className="text-center text-2xl font-bold text-white sm:text-3xl mb-10">
              Local Trades + Global Freelance
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              <div
                className="rounded-2xl p-8"
                style={{ border: "1px solid rgba(245,158,11,0.2)", background: "rgba(245,158,11,0.04)" }}
              >
                <div className="text-3xl mb-4">🔨</div>
                <h3 className="text-lg font-bold text-white mb-3">Skilled Trades</h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: "#a0b0cc" }}>
                  Plumbers, electricians, carpenters, welders, masons, painters and more.
                  Worker listings are created and verified by trusted community curators —
                  ensuring every profile is legitimate before it goes live.
                </p>
                <ul className="flex flex-col gap-2 text-sm" style={{ color: "rgba(251,191,36,0.7)" }}>
                  {["Community-curated listings", "Local search by area", "In-person service categories", "Direct tip payments in XLM"].map(f => (
                    <li key={f} className="flex items-center gap-2">
                      <span style={{ color: "#f59e0b" }}>✓</span> {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className="rounded-2xl p-8"
                style={{ border: "1px solid rgba(220,38,38,0.2)", background: "rgba(220,38,38,0.04)" }}
              >
                <div className="text-3xl mb-4">💻</div>
                <h3 className="text-lg font-bold text-white mb-3">Global Freelance</h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: "#a0b0cc" }}>
                  Developers, designers, writers, marketers, data analysts and more.
                  Freelancers self-register, publish service packages, and work with
                  clients anywhere in the world — all paid through Stellar escrow.
                </p>
                <ul className="flex flex-col gap-2 text-sm" style={{ color: "rgba(251,191,36,0.7)" }}>
                  {["Self-registration for freelancers", "Milestone-based contracts", "Remote-first, global categories", "Escrow-protected payments"].map(f => (
                    <li key={f} className="flex items-center gap-2">
                      <span style={{ color: "#f59e0b" }}>✓</span> {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Technology */}
        <section className="mx-auto max-w-5xl px-4 py-20">
          <p className="text-center text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#f59e0b" }}>
            The Technology
          </p>
          <h2 className="text-center text-2xl font-bold text-white sm:text-3xl mb-4">
            Open Infrastructure, Zero Gatekeepers
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed mb-12" style={{ color: "#a0b0cc" }}>
            Alibabs is built on public, decentralised infrastructure — no single point of failure,
            no platform that can freeze your funds or de-platform your business.
          </p>
          <div className="grid gap-6 sm:grid-cols-3">
            {TECH.map(({ name, description }) => (
              <div
                key={name}
                className="rounded-2xl p-6"
                style={{ border: "1px solid #1e2a42", background: "#0c1220" }}
              >
                <h3 className="font-semibold mb-2" style={{ color: "#f59e0b" }}>{name}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#a0b0cc" }}>{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 py-24 text-center" style={{ background: "linear-gradient(135deg, #1a0f00 0%, #2d1a00 60%, #0a0600 100%)" }}>
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(ellipse 50% 50% at 50% 100%, rgba(245,158,11,0.10) 0%, transparent 70%)" }}
          />
          <div className="relative max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Ready to Work Without Borders?
            </h2>
            <p className="mt-4 text-base" style={{ color: "rgba(251,191,36,0.6)" }}>
              Join as a client to hire verified talent, or register as a worker to start earning directly.
            </p>
            <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/auth/register"
                className="rounded-xl px-8 py-3.5 text-sm font-semibold text-[#05080f] transition-all hover:brightness-110 shadow-lg"
                style={{ background: "linear-gradient(135deg, #fbbf24, #f59e0b)", boxShadow: "0 0 24px rgba(245,158,11,0.35)" }}
              >
                Get Started Free
              </Link>
              <Link
                href="/workers"
                className="rounded-xl px-8 py-3.5 text-sm font-medium transition-colors hover:bg-white/5"
                style={{ border: "1px solid rgba(251,191,36,0.3)", color: "#fbbf24" }}
              >
                Browse Workers
              </Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
