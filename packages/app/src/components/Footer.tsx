import Link from "next/link";

const LINKS = {
  quick: [
    { href: "/workers", label: "Workers" },
    { href: "/about", label: "About" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-[#060f1e] mt-auto">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-3">
            <span className="text-xl font-bold text-white">
              Ali<span className="text-gold">babs</span>
            </span>
            <p className="text-sm text-gold/40 leading-relaxed">
              A trustless protocol on Stellar connecting communities with local tradespeople — curated on-chain, no intermediaries.
            </p>
            <div className="flex gap-3 mt-2">
              <span className="inline-block w-2 h-2 rounded-full bg-gold animate-pulse" />
              <span className="text-xs text-gold/40">Powered by Stellar</span>
            </div>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white/80 uppercase tracking-wider">Quick Links</h3>
            <ul className="flex flex-col gap-2">
              {LINKS.quick.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-gold/40 hover:text-gold transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white/80 uppercase tracking-wider">Legal</h3>
            <ul className="flex flex-col gap-2">
              {LINKS.legal.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-gold/40 hover:text-gold transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white/80 uppercase tracking-wider">Community</h3>
            <div className="flex flex-col gap-2">
              <a href="https://t.me/alibabs" target="_blank" rel="noopener noreferrer" className="text-sm text-gold/40 hover:text-gold transition-colors">Telegram</a>
              <a href="https://github.com/alibabs" target="_blank" rel="noopener noreferrer" className="text-sm text-gold/40 hover:text-gold transition-colors">GitHub</a>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-gold/20 pt-6 text-center text-xs text-gold/25">
          © {new Date().getFullYear()} Alibabs. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
