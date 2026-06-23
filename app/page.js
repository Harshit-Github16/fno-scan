import React from 'react';
import Link from 'next/link';
import { 
  TrendingUp, 
  Layers, 
  ScanSearch, 
  Table, 
  ShieldAlert, 
  Activity,
  Calendar,
  BarChart3,
  Flame,
  ArrowRight
} from 'lucide-react';
import FadeIn from '@/components/ui/FadeIn';

export const metadata = {
  title: 'F&O Scan - Real-time Derivatives Terminal',
  description: 'Supercharge your trading performance with premium live NSE option chains, build-up scanners, and derivatives sentiment models.',
};

export default function Home() {
  const tools = [
    {
      name: 'Option Chain',
      desc: 'Side-by-side calls and puts contract spread centered around the ATM strike price.',
      href: '/option-chain',
      icon: Table,
      badge: 'Real-time'
    },
    {
      name: 'OI Scanner',
      desc: 'Track option contract build-up: Long, Short, Short Covering, and Long Unwinding signals.',
      href: '/scanner',
      icon: ScanSearch,
      badge: 'Live Scan'
    },
    {
      name: 'PCR Analysis',
      desc: 'Compute dynamic Put-Call Ratio indices to capture bearish or bullish market pivots.',
      href: '/pcr',
      icon: TrendingUp,
      badge: 'Sentiment'
    },
    {
      name: 'Max Pain Theory',
      desc: 'Calculate option writer loss thresholds to predict expiry day price magnets.',
      href: '/max-pain',
      icon: ShieldAlert,
      badge: 'Strategy'
    },
    {
      name: 'Support & Resistance',
      desc: 'Identify critical dynamic barriers derived directly from live OI concentrations.',
      href: '/support-resistance',
      icon: Layers,
      badge: 'Levels'
    },
    {
      name: 'India VIX',
      desc: 'Monitor index volatility and overall risk premium metrics for option pricing.',
      href: '/india-vix',
      icon: Flame,
      badge: 'Volatility'
    },
    {
      name: 'Expiry Analysis',
      desc: 'Analyze Open Interest shifts and volume spreads across weekly/monthly expiries.',
      href: '/expiry-analysis',
      icon: Calendar,
      badge: 'Time-decay'
    },
    {
      name: 'F&O Stocks',
      desc: 'Explore derivative market data and metrics across all NSE listed stock options.',
      href: '/fno-stocks',
      icon: Activity,
      badge: 'Directory'
    },
    {
      name: 'OI Analysis',
      desc: 'Render call vs. put open interest bar charts to spot massive option writing zones.',
      href: '/oi-analysis',
      icon: BarChart3,
      badge: 'Charts'
    }
  ];

  return (
    <div className="space-y-20 py-6">
      
      {/* Hero Section */}
      <section className="text-center max-w-4xl mx-auto space-y-6 pt-10">
        <FadeIn>
          <div className="inline-flex items-center space-x-2 bg-brand-gold/10 border border-brand-gold/20 px-4 py-2 rounded-full text-xs font-bold text-brand-gold">
            <Activity size={14} className="animate-pulse" />
            <span>Professional Derivatives Analytics Terminal</span>
          </div>
        </FadeIn>
        
        <FadeIn delay={0.1}>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.1] text-text-primary">
            Supercharge Your <span className="bg-gradient-to-r from-brand-gold to-yellow-500 bg-clip-text text-transparent">F&amp;O Trading</span> Analysis
          </h1>
        </FadeIn>
        
        <FadeIn delay={0.2}>
          <p className="text-sm sm:text-base text-text-secondary max-w-xl mx-auto leading-relaxed">
            Access institutional-grade NSE derivatives analytics. Track live option chains, open interest shifts, put-call ratios, max pain thresholds, and dynamic build-up scanners.
          </p>
        </FadeIn>

        <FadeIn delay={0.3}>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link 
              href="/option-chain" 
              className="bg-brand-gold hover:bg-brand-gold-hover text-bg-primary font-bold px-6 py-3 rounded-xl transition-all shadow-md flex items-center gap-2 group text-sm"
            >
              <span>Launch Option Chain</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/scanner" 
              className="bg-bg-secondary border border-border-custom hover:border-brand-gold text-text-primary font-bold px-6 py-3 rounded-xl transition-all text-sm"
            >
              Open OI Scanners
            </Link>
          </div>
        </FadeIn>
      </section>

      {/* Features Grid */}
      <section className="space-y-8">
        <FadeIn delay={0.4}>
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-black tracking-tight text-text-primary">Interactive Derivatives Suite</h2>
            <p className="text-xs text-text-secondary mt-1">Select from our specialized tools to analyze market structures and order-book flows.</p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool, idx) => {
            const Icon = tool.icon;
            return (
              <FadeIn key={idx} delay={0.1 * idx}>
                <Link 
                  href={tool.href}
                  className="group flex flex-col justify-between h-48 p-6 bg-bg-secondary border border-border-custom rounded-xl transition-all duration-300 hover:shadow-md hover:border-brand-gold/45"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <div className="p-2.5 bg-brand-gold/10 text-brand-gold rounded-lg group-hover:bg-brand-gold/20 transition-all">
                        <Icon size={20} />
                      </div>
                      <span className="text-[9px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded bg-bg-primary border border-border-custom text-text-secondary">
                        {tool.badge}
                      </span>
                    </div>
                    <h3 className="font-extrabold text-sm text-text-primary group-hover:text-brand-gold transition-colors">
                      {tool.name}
                    </h3>
                    <p className="text-xs text-text-secondary leading-relaxed line-clamp-2">
                      {tool.desc}
                    </p>
                  </div>
                  <div className="flex items-center text-[10px] font-bold text-brand-gold group-hover:translate-x-1 transition-transform">
                    <span>Analyze Now</span>
                    <ArrowRight size={10} className="ml-1" />
                  </div>
                </Link>
              </FadeIn>
            );
          })}
        </div>
      </section>

    </div>
  );
}
