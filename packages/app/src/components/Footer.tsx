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
    <footer className="border-t border-blue-900/50 bg-[#060f1e] mt-auto">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-3">
            <span className="text-xl font-bold text-white">
              Ali<span className="text-blue-400">babs</span>
            </span>
            <p className="text-sm text-blue-200/50 leading-relaxed">
              A trustless protocol on Stellar connecting communities with local tradespeople — curated on-chain, no intermediaries.
            </p>
            <div className="flex gap-3 mt-2">
              <span className="inline-block w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-xs text-blue-300/50">Powered by Stellar</span>
            </div>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white/80 uppercase tracking-wider">Quick Links</h3>
            <ul className="flex flex-col gap-2">
              {LINKS.quick.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-blue-200/50 hover:text-blue-300 transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white/80 uppercase tracking-wider">Legal</h3>
            <ul className="flex flex-col gap-2">
              {LINKS.legal.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-blue-200/50 hover:text-blue-300 transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white/80 uppercase tracking-wider">Community</h3>
            <div className="flex flex-col gap-2">
              <a href="https://t.me/alibabs" target="_blank" rel="noopener noreferrer" className="text-sm text-blue-200/50 hover:text-blue-300 transition-colors">Telegram</a>
              <a href="https://github.com/alibabs" target="_blank" rel="noopener noreferrer" className="text-sm text-blue-200/50 hover:text-blue-300 transition-colors">GitHub</a>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-blue-900/40 pt-6 text-center text-xs text-blue-200/30">
          © {new Date().getFullYear()} Alibabs. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
