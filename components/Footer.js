import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-custom bg-bg-secondary text-text-secondary py-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Brand/About */}
          <div className="space-y-4">
            <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-brand-gold to-yellow-500 bg-clip-text text-transparent">
              F&amp;O Scan
            </span>
            <p className="text-xs leading-relaxed max-w-sm text-text-secondary">
              An advanced derivatives terminal designed for real-time tracking of option chains, build-ups, support, resistance, put-call ratios, and expiry trends on the Indian stock exchange (NSE).
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-text-primary">
              Derivatives Tools
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <Link href="/option-chain" className="hover:text-brand-gold transition-colors">Option Chain</Link>
              <Link href="/scanner" className="hover:text-brand-gold transition-colors">Scanner</Link>
              <Link href="/pcr" className="hover:text-brand-gold transition-colors">PCR Analysis</Link>
              <Link href="/max-pain" className="hover:text-brand-gold transition-colors">Max Pain</Link>
              <Link href="/support-resistance" className="hover:text-brand-gold transition-colors">S&amp;R Levels</Link>
              <Link href="/india-vix" className="hover:text-brand-gold transition-colors">India VIX</Link>
            </div>
          </div>

          {/* Legal / Disclaimer */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-text-primary">
              Disclaimer
            </h4>
            <p className="text-[10px] leading-relaxed text-text-secondary/80">
              Derivatives trading involves high risks. All data provided is for educational and informational purposes only. F&amp;O Scan is not SEBI registered and does not provide financial or trading recommendations.
            </p>
          </div>

        </div>

        <div className="mt-8 pt-8 border-t border-border-custom text-center text-xs text-text-secondary/60">
          <p>© {currentYear} F&amp;O Scan. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
