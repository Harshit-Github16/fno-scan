import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Activity,
  CheckCircle2,
  MousePointer,
  TrendingUp,
  Award,
  Zap,
  ShieldCheck,
  Globe,
  Building
} from 'lucide-react';
import FadeIn from '@/components/ui/FadeIn';

export const metadata = {
  title: 'F&O Scan - Real-time Derivatives Terminal',
  description: 'Supercharge your trading performance with premium live NSE option chains, Gift Nifty tracking, and institutional FII/DII data.',
};

export default function Home() {
  return (
    <div className="space-y-24 pb-16">

      {/* Premium Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden border-b border-white/5 text-white bg-black py-16 lg:py-24 px-8 w-full">
        {/* Glow Spheres */}
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-brand-gold/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -left-12 -top-12 w-64 h-64 bg-yellow-600/5 rounded-full blur-[90px] pointer-events-none" />

        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

        <div className="relative z-10 max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mx-auto">
          {/* Hero Content (left column) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <FadeIn>
              <div className="inline-flex items-center space-x-2 bg-brand-gold/10 border border-brand-gold/20 px-4 py-2 rounded-full text-xs font-bold text-brand-gold tracking-wide">
                <Activity size={14} className="animate-pulse" />
                <span>Professional Derivatives Analytics Terminal</span>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.1] text-white">
                Supercharge Your <br /> 
                <span className="bg-gradient-to-r from-brand-gold to-yellow-500 bg-clip-text text-transparent">F&amp;O Trading</span> Analysis
              </h1>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="text-sm sm:text-base text-gray-400 max-w-xl leading-relaxed">
                Access institutional-grade NSE derivatives analytics. Track live option chains, international Gift Nifty futures, and FII/DII institutional flows.
              </p>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href="/option-chain"
                  className="bg-brand-gold hover:bg-brand-gold-hover text-black font-extrabold px-6 py-3.5 rounded-xl transition-all shadow-lg flex items-center gap-2 group text-sm btn-shine-effect hover:scale-[1.02]"
                >
                  <span>Launch Option Chain</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/gift-nifty"
                  className="bg-transparent border border-white/10 hover:border-brand-gold/45 text-white font-extrabold px-6 py-3.5 rounded-xl transition-all text-sm backdrop-blur-sm hover:scale-[1.02]"
                >
                  Monitor Gift Nifty
                </Link>
              </div>
            </FadeIn>

            {/* Quick highlights row */}
            <FadeIn delay={0.4}>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 text-left border-t border-white/5 mt-8">
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Zap size={12} className="text-brand-gold" />
                    Real-time Data
                  </h4>
                  <p className="text-[10px] text-gray-500">Live Market Updates</p>
                </div>

                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Award size={12} className="text-brand-gold" />
                    NSE Compliant
                  </h4>
                  <p className="text-[10px] text-gray-500">Official Exchange Data</p>
                </div>

                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                    <TrendingUp size={12} className="text-brand-gold" />
                    Advanced Charts
                  </h4>
                  <p className="text-[10px] text-gray-500">Best In-class Tools</p>
                </div>

                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                    <ShieldCheck size={12} className="text-brand-gold" />
                    Secure &amp; Reliable
                  </h4>
                  <p className="text-[10px] text-gray-500">99.9% Uptime Guarantee</p>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Simulated Terminal Live Dashboard Preview (right column) */}
          <div className="lg:col-span-5 w-full flex justify-center lg:justify-end">
            <FadeIn delay={0.2} className="w-full max-w-md">
              <div className="relative rounded-2xl border border-white/5 bg-[#0d0d0f] shadow-2xl p-5 overflow-hidden group/hero-card">
                <div className="absolute -inset-px bg-gradient-to-r from-brand-gold/0 via-brand-gold/10 to-brand-gold/0 opacity-0 group-hover/hero-card:opacity-100 transition-opacity duration-500 rounded-2xl blur-sm -z-10" />
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808003_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:10px_10px]" />
                
                {/* Header bar */}
                <div className="flex justify-between items-center pb-3 border-b border-white/5 mb-4">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                  </div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">LIVE TERMINAL v1.0</span>
                </div>

                {/* Dashboard stats row */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                    <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider block">NIFTY 50</span>
                    <span className="text-base font-black text-emerald-400">24,360.20</span>
                    <span className="text-[9px] text-emerald-500 font-bold block">+0.58%</span>
                  </div>
                  <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                    <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider block">BANK NIFTY</span>
                    <span className="text-base font-black text-rose-400">52,840.40</span>
                    <span className="text-[9px] text-rose-500 font-bold block">-0.32%</span>
                  </div>
                </div>

                {/* Live chart visualization */}
                <div className="bg-[#080809] border border-white/5 rounded-xl p-3 h-36 flex flex-col justify-between mb-4">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-gray-400 font-bold">Nifty Intraday Trend</span>
                    <span className="text-emerald-400 font-mono">1m Interval</span>
                  </div>

                  {/* SVG Candle Chart */}
                  <div className="flex-1 flex items-end gap-1.5 pt-4 pb-2">
                    {[
                      { h: 'h-12', c: 'bg-emerald-500/30 border-emerald-500', w: 'h-16' },
                      { h: 'h-16', c: 'bg-emerald-500/30 border-emerald-500', w: 'h-20' },
                      { h: 'h-10', c: 'bg-rose-500/30 border-rose-500', w: 'h-14' },
                      { h: 'h-14', c: 'bg-emerald-500/30 border-emerald-500', w: 'h-18' },
                      { h: 'h-20', c: 'bg-emerald-500/30 border-emerald-500', w: 'h-24' },
                      { h: 'h-16', c: 'bg-rose-500/30 border-rose-500', w: 'h-20' },
                      { h: 'h-24', c: 'bg-emerald-500/30 border-emerald-500', w: 'h-28' },
                    ].map((item, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center justify-end relative h-full">
                        {/* wick */}
                        <div className={`w-[1px] absolute bg-gray-500/60 ${item.w}`} />
                        {/* body */}
                        <div className={`w-full rounded-sm border ${item.h} ${item.c} relative z-10`} />
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between text-[9px] text-gray-500 border-t border-white/5 pt-1.5">
                    <span>10:00 AM</span>
                    <span>11:30 AM</span>
                    <span>01:00 PM</span>
                  </div>
                </div>

                {/* Option Builder momentum slider */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-[10px] text-gray-400">
                    <span>Active Buyers Momentum</span>
                    <span className="text-brand-gold font-bold">78% Strength</span>
                  </div>
                  <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-brand-gold to-yellow-500 h-full rounded-full" style={{ width: '78%' }} />
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Feature Details Section 1: Option Chain */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-8 max-w-5xl mx-auto w-full">
        <FadeIn className="w-full flex justify-start">
          {/* Interactive Simulated Option Chain Widget */}
          <div className="group relative aspect-[4/3] max-w-sm w-full rounded-2xl border border-white/5 bg-gradient-to-b from-[#121214] to-[#0a0a0b] hover:border-brand-gold/40 transition-all duration-300 shadow-2xl p-6 flex flex-col justify-between overflow-hidden">
            {/* Soft gold glow and grid pattern */}
            <div className="absolute -inset-px bg-gradient-to-r from-brand-gold/0 via-brand-gold/10 to-brand-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-sm -z-10" />
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold/5 rounded-full blur-2xl -z-10" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:10px_10px]" />
            
            {/* Simulated UI Content */}
            <div className="relative z-10 flex justify-between items-center pb-3 border-b border-white/5">
              <span className="text-xs font-bold text-white tracking-wide">NIFTY OPTION CHAIN</span>
              <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 px-2.5 py-0.5 rounded-full font-bold">LIVE GREEKS</span>
            </div>

            <div className="relative z-10 flex-1 py-4 flex flex-col justify-center space-y-3">
              {/* Option row 1 */}
              <div className="flex justify-between items-center text-xs">
                <span className="text-emerald-400 font-semibold">₹182.40 (CALL)</span>
                <span className="text-gray-400 bg-white/5 px-2 py-0.5 rounded font-mono">24,200</span>
                <span className="text-rose-400 font-semibold">₹94.20 (PUT)</span>
              </div>
              {/* Option row 2 */}
              <div className="flex justify-between items-center text-xs bg-brand-gold/5 py-1 px-2 rounded border border-brand-gold/10">
                <span className="text-emerald-400 font-bold">₹124.60 (+15%)</span>
                <span className="text-brand-gold font-bold font-mono">24,300 (ATM)</span>
                <span className="text-rose-400 font-bold">₹138.10 (+22%)</span>
              </div>
              {/* Option row 3 */}
              <div className="flex justify-between items-center text-xs">
                <span className="text-emerald-400 font-semibold">₹78.90 (CALL)</span>
                <span className="text-gray-400 bg-white/5 px-2 py-0.5 rounded font-mono">24,400</span>
                <span className="text-rose-400 font-semibold">₹195.80 (PUT)</span>
              </div>
            </div>

            {/* Payoff visualization or OI summary */}
            <div className="relative z-10 pt-3 border-t border-white/5 flex justify-between items-center text-[10px] text-gray-400">
              <span>PCR: <strong className="text-white">1.24 (Bullish)</strong></span>
              <span>Max Pain: <strong className="text-brand-gold">24,300</strong></span>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="space-y-6 text-left">
            <div className="inline-flex items-center space-x-1.5 bg-brand-gold/15 border border-brand-gold/20 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest text-brand-gold">
              <Activity size={10} />
              <span>Real-Time Analytics</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-text-primary leading-tight text-left">
              Option Chain <br />
              <span className="bg-gradient-to-r from-brand-gold to-brand-gold-hover bg-clip-text text-transparent">Intelligence</span>
            </h2>
            <p className="text-xs text-text-secondary leading-relaxed text-left">
              Deep dive into options data with real-time greeks, OI analysis, and smart insights. Identify support levels, resistance markers, and buyer/seller concentration fields dynamically.
            </p>
            <ul className="space-y-2.5 text-xs text-text-primary font-semibold text-left">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-brand-gold shrink-0" />
                <span>Live option chain with greeks</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-brand-gold shrink-0" />
                <span>Max Pain &amp; PCR analysis</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-brand-gold shrink-0" />
                <span>OI change heatmaps</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-brand-gold shrink-0" />
                <span>Strategy builder &amp; payoff charts</span>
              </li>
            </ul>
            <div className="pt-2 text-left">
              <Link href="/option-chain" className="text-xs font-bold text-brand-gold hover:text-brand-gold-hover flex items-center gap-1 group">
                <span>Explore Option Chain</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Feature Details Section 2: Gift Nifty */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-8 max-w-5xl mx-auto w-full">
        <FadeIn delay={0.15}>
          <div className="space-y-6 text-left">
            <div className="inline-flex items-center space-x-1.5 bg-brand-gold/15 border border-brand-gold/20 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest text-brand-gold">
              <Globe size={10} />
              <span>Global Market Tracking</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-text-primary leading-tight text-left">
              Gift Nifty <br />
              <span className="bg-gradient-to-r from-brand-gold to-brand-gold-hover bg-clip-text text-transparent">Live Tracking</span>
            </h2>
            <p className="text-xs text-text-secondary leading-relaxed text-left">
              Monitor Gift Nifty (SGX Nifty) in real-time and analyze global market sentiment. Access arbitrage tracking values to predict Indian index opening trends.
            </p>
            <ul className="space-y-2.5 text-xs text-text-primary font-semibold text-left">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-brand-gold shrink-0" />
                <span>Real-time SGX Nifty futures</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-brand-gold shrink-0" />
                <span>Premium/discount analysis</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-brand-gold shrink-0" />
                <span>Global market indicators</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-brand-gold shrink-0" />
                <span>Impact on Indian markets</span>
              </li>
            </ul>
            <div className="pt-2 text-left">
              <Link href="/gift-nifty" className="text-xs font-bold text-brand-gold hover:text-brand-gold-hover flex items-center gap-1 group">
                <span>Track Gift Nifty</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </FadeIn>

        <FadeIn className="w-full flex justify-start lg:justify-end">
          {/* Interactive Simulated Gift Nifty Widget */}
          <div className="group relative aspect-[4/3] max-w-sm w-full rounded-2xl border border-white/5 bg-gradient-to-b from-[#121214] to-[#0a0a0b] hover:border-brand-gold/40 transition-all duration-300 shadow-2xl p-6 flex flex-col justify-between overflow-hidden">
            {/* Soft gold glow and grid pattern */}
            <div className="absolute -inset-px bg-gradient-to-r from-brand-gold/0 via-brand-gold/10 to-brand-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-sm -z-10" />
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold/5 rounded-full blur-2xl -z-10" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:10px_10px]" />

            <div className="relative z-10 flex justify-between items-center pb-3 border-b border-white/5">
              <span className="text-xs font-bold text-white tracking-wide">GIFT NIFTY INDEX</span>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] text-emerald-400 font-bold uppercase">Trading Live</span>
              </div>
            </div>

            <div className="relative z-10 flex-1 py-4 flex flex-col justify-center text-left space-y-2">
              <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">SGX Futures Price</div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-white tracking-tight">24,378.50</span>
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded-md">+148.20 (+0.61%)</span>
              </div>
              
              {/* Simulated mini line chart */}
              <div className="w-full h-8 pt-2">
                <svg viewBox="0 0 100 20" className="w-full h-full text-emerald-400 overflow-visible">
                  <path
                    d="M0,18 Q15,12 30,15 T60,6 T90,2 L100,5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M0,18 Q15,12 30,15 T60,6 T90,2 L100,5 L100,20 L0,20 Z"
                    fill="url(#grad)"
                    className="opacity-10"
                  />
                  <defs>
                    <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="currentColor" />
                      <stop offset="100%" stopColor="transparent" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>

            <div className="relative z-10 pt-3 border-t border-white/5 flex justify-between items-center text-[10px] text-gray-400">
              <span>Arbitrage Premium: <strong className="text-emerald-400">+34.50 Pts</strong></span>
              <span>Predicted Open: <strong className="text-white">Gap Up</strong></span>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Feature Details Section 3: FII & DII Data */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-8 max-w-5xl mx-auto w-full">
        <FadeIn className="w-full flex justify-start">
          {/* Interactive Simulated FII / DII Widget */}
          <div className="group relative aspect-[4/3] max-w-sm w-full rounded-2xl border border-white/5 bg-gradient-to-b from-[#121214] to-[#0a0a0b] hover:border-brand-gold/40 transition-all duration-300 shadow-2xl p-6 flex flex-col justify-between overflow-hidden">
            {/* Soft gold glow and grid pattern */}
            <div className="absolute -inset-px bg-gradient-to-r from-brand-gold/0 via-brand-gold/10 to-brand-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-sm -z-10" />
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold/5 rounded-full blur-2xl -z-10" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:10px_10px]" />

            <div className="relative z-10 flex justify-between items-center pb-3 border-b border-white/5">
              <span className="text-xs font-bold text-white tracking-wide">FII / DII ACTIVITY (CASH)</span>
              <span className="text-[10px] text-gray-400 font-bold uppercase">Today's Net</span>
            </div>

            <div className="relative z-10 flex-1 py-4 flex flex-col justify-center space-y-4">
              {/* FII Row */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-white">FII Net Flows</span>
                  <span className="text-emerald-400 font-bold">+₹1,842.50 Cr</span>
                </div>
                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full" style={{ width: '75%' }} />
                </div>
              </div>

              {/* DII Row */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-white">DII Net Flows</span>
                  <span className="text-rose-400 font-bold">-₹648.20 Cr</span>
                </div>
                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-rose-500 to-orange-400 h-full rounded-full" style={{ width: '38%' }} />
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-3 border-t border-white/5 flex justify-between items-center text-[10px] text-gray-400">
              <span>Overall Sentiment: <strong className="text-emerald-400">Bullish Cash Flow</strong></span>
              <span>Segment: <strong className="text-white">NSE Equity</strong></span>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="space-y-6 text-left">
            <div className="inline-flex items-center space-x-1.5 bg-brand-gold/15 border border-brand-gold/20 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest text-brand-gold">
              <Building size={10} />
              <span>Institutional Flows</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-text-primary leading-tight text-left">
              FII &amp; DII Data <br />
              <span className="bg-gradient-to-r from-brand-gold to-brand-gold-hover bg-clip-text text-transparent font-black text-left">Analytics</span>
            </h2>
            <p className="text-xs text-text-secondary leading-relaxed text-left">
              Track institutional money flow with comprehensive FII/DII data and smart analytics. Map purchase and sale metrics over dynamic daily segments.
            </p>
            <ul className="space-y-2.5 text-xs text-text-primary font-semibold text-left">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-brand-gold shrink-0" />
                <span>Daily net buying/selling</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-brand-gold shrink-0" />
                <span>Cash &amp; derivatives data</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-brand-gold shrink-0" />
                <span>Historical trends</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-brand-gold shrink-0" />
                <span>Smart flow analysis</span>
              </li>
            </ul>
            <div className="pt-2 text-left">
              <Link href="/fii-dii" className="text-xs font-bold text-brand-gold hover:text-brand-gold-hover flex items-center gap-1 group">
                <span>View FII/DII Data</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* How it Works Section */}
      <section className="text-center space-y-12 border-t border-border-custom/50 pt-16 px-8 max-w-5xl mx-auto w-full">
        <div className="space-y-2 w-full text-center">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-gold bg-brand-gold/10 px-3 py-1 rounded-full border border-brand-gold/20">How It Works</span>
          <h2 className="text-2xl sm:text-3xl font-black text-text-primary">Simple Steps to Smarter Trading</h2>
          <p className="text-xs text-text-secondary max-w-md mx-auto">Get started in 3 simple steps and level up your F&amp;O trading game with institutional-grade data.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FadeIn>
            <div className="group relative p-8 bg-gradient-to-b from-[#121214] to-[#0a0a0b] border border-white/5 hover:border-brand-gold/40 transition-all duration-300 rounded-2xl flex flex-col justify-between h-52 overflow-hidden hover:-translate-y-1 shadow-xl">
              <div className="absolute -inset-px bg-gradient-to-r from-brand-gold/0 via-brand-gold/10 to-brand-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-sm -z-10" />
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold/5 rounded-full blur-2xl -z-10 group-hover:bg-brand-gold/10 transition-colors" />
              
              <div className="flex justify-between items-start">
                <span className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-brand-gold/45 to-brand-gold/10">01</span>
                <div className="p-3 bg-brand-gold/10 border border-brand-gold/20 rounded-xl text-brand-gold group-hover:scale-110 transition-transform duration-300">
                  <MousePointer size={20} />
                </div>
              </div>
              <div className="text-left space-y-1.5 mt-4">
                <h4 className="text-sm font-bold text-white group-hover:text-brand-gold transition-colors duration-300">Choose Your Tool</h4>
                <p className="text-xs text-gray-400 leading-relaxed">Select from our powerful, real-time suite of NSE derivatives analytics and trackers.</p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="group relative p-8 bg-gradient-to-b from-[#121214] to-[#0a0a0b] border border-white/5 hover:border-brand-gold/40 transition-all duration-300 rounded-2xl flex flex-col justify-between h-52 overflow-hidden hover:-translate-y-1 shadow-xl">
              <div className="absolute -inset-px bg-gradient-to-r from-brand-gold/0 via-brand-gold/10 to-brand-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-sm -z-10" />
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold/5 rounded-full blur-2xl -z-10 group-hover:bg-brand-gold/10 transition-colors" />

              <div className="flex justify-between items-start">
                <span className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-brand-gold/45 to-brand-gold/10">02</span>
                <div className="p-3 bg-brand-gold/10 border border-brand-gold/20 rounded-xl text-brand-gold group-hover:scale-110 transition-transform duration-300">
                  <TrendingUp size={20} />
                </div>
              </div>
              <div className="text-left space-y-1.5 mt-4">
                <h4 className="text-sm font-bold text-white group-hover:text-brand-gold transition-colors duration-300">Analyze &amp; Track</h4>
                <p className="text-xs text-gray-400 leading-relaxed">Gain absolute clarity with live option chains, open interest metrics, and flow charts.</p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="group relative p-8 bg-gradient-to-b from-[#121214] to-[#0a0a0b] border border-white/5 hover:border-brand-gold/40 transition-all duration-300 rounded-2xl flex flex-col justify-between h-52 overflow-hidden hover:-translate-y-1 shadow-xl">
              <div className="absolute -inset-px bg-gradient-to-r from-brand-gold/0 via-brand-gold/10 to-brand-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-sm -z-10" />
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold/5 rounded-full blur-2xl -z-10 group-hover:bg-brand-gold/10 transition-colors" />

              <div className="flex justify-between items-start">
                <span className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-brand-gold/45 to-brand-gold/10">03</span>
                <div className="p-3 bg-brand-gold/10 border border-brand-gold/20 rounded-xl text-brand-gold group-hover:scale-110 transition-transform duration-300">
                  <Activity size={20} />
                </div>
              </div>
              <div className="text-left space-y-1.5 mt-4">
                <h4 className="text-sm font-bold text-white group-hover:text-brand-gold transition-colors duration-300">Trade Smart</h4>
                <p className="text-xs text-gray-400 leading-relaxed">Execute trades backed by data-driven strategies, payoff analysis, and market flows.</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Footer CTA Banner */}
      <section className="relative overflow-hidden rounded-3xl p-10 md:p-14 border border-brand-gold/20 bg-gradient-to-r from-[#0c0c0e] via-[#141417] to-[#0c0c0e] shadow-2xl mx-8 flex flex-col md:flex-row justify-between items-center gap-8 group max-w-5xl md:mx-auto">
        {/* Glow Effects */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 bg-brand-gold/10 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute -right-16 -bottom-16 w-48 h-48 bg-brand-gold/5 rounded-full blur-[60px] pointer-events-none" />
        
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />

        <div className="relative z-10 space-y-3 text-center md:text-left max-w-xl">
          <div className="inline-flex items-center space-x-1.5 bg-brand-gold/10 border border-brand-gold/20 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest text-brand-gold mb-1">
            <Zap size={10} className="animate-pulse" />
            <span>Instant Access</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight">
            Ready to Supercharge <br className="hidden sm:inline" /> Your <span className="bg-gradient-to-r from-brand-gold to-yellow-500 bg-clip-text text-transparent">Trading Analytics?</span>
          </h2>
          <p className="text-xs text-gray-400 leading-relaxed">
            Join thousands of smart traders who trust F&amp;O Scan for their daily NSE derivatives analysis. Get started with our real-time toolkit today.
          </p>
        </div>

        <div className="relative z-10 shrink-0">
          <Link
            href="/option-chain"
            className="bg-brand-gold hover:bg-brand-gold-hover text-black font-black px-8 py-4 rounded-xl transition-all shadow-xl text-sm flex items-center gap-2 group/btn btn-shine-effect hover:scale-[1.03]"
          >
            <span>Launch Terminal</span>
            <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

    </div>
  );
}
