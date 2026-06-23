import React from 'react';
import { fetchOptionChain } from '@/lib/nse';
import StatCard from '@/components/ui/StatCard';
import FadeIn from '@/components/ui/FadeIn';
import OptionChainTable from '@/components/OptionChainTable';

export const metadata = {
  title: 'Live Option Chain (CE/PE) - F&O Scan',
  description: 'Analyze real-time NIFTY, BANKNIFTY and FINNIFTY Call and Put open interest, implied volatility, volume, and last traded prices.',
};

export default async function OptionChainPage(props) {
  const searchParams = await props.searchParams;
  const symbol = searchParams.symbol || 'NIFTY';
  const data = await fetchOptionChain(symbol);
  
  const underlyingValue = data.records?.underlyingValue || 0;
  const timestamp = data.records?.timestamp || '';
  const rows = data.records?.data || [];

  // Filter strikes to show a reasonable window around ATM for maximum readability
  const step = symbol === 'NIFTY' ? 50 : 100;
  const baseStrike = Math.round(underlyingValue / step) * step;
  const range = symbol === 'NIFTY' ? 10 * step : 15 * step;
  const filteredRows = rows.filter(r => Math.abs(r.strikePrice - baseStrike) <= range);

  return (
    <div className="space-y-8">
      <FadeIn>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Live Option Chain</h1>
            <p className="text-xs text-text-secondary mt-1">Real-time derivatives terminal feed • Last updated: {timestamp}</p>
          </div>
          <div className="flex items-center gap-2">
            <a href="?symbol=NIFTY" className={`px-4 py-2 rounded-lg text-xs font-bold border ${symbol === 'NIFTY' ? 'bg-brand-gold/15 border-brand-gold text-brand-gold' : 'border-border-custom bg-bg-secondary'}`}>NIFTY</a>
            <a href="?symbol=BANKNIFTY" className={`px-4 py-2 rounded-lg text-xs font-bold border ${symbol === 'BANKNIFTY' ? 'bg-brand-gold/15 border-brand-gold text-brand-gold' : 'border-border-custom bg-bg-secondary'}`}>BANKNIFTY</a>
          </div>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <FadeIn delay={0.1}>
          <StatCard title="Spot Price" value={`₹${underlyingValue.toLocaleString('en-IN')}`} subtitle={symbol} />
        </FadeIn>
        <FadeIn delay={0.2}>
          <StatCard title="Total Strikes" value={rows.length} subtitle="Active contracts listed" />
        </FadeIn>
        <FadeIn delay={0.3}>
          <StatCard title="Segment Status" value="ACTIVE" subtitle="NSE live feed connected" />
        </FadeIn>
      </div>

      <FadeIn delay={0.4}>
        <div className="space-y-4">
          <div className="flex justify-between items-center px-1">
            <h2 className="text-sm font-bold uppercase tracking-wider text-text-secondary">CE / PE Real-Time Spread</h2>
            <span className="text-[10px] text-brand-gold bg-brand-gold/10 px-2 py-0.5 rounded font-bold uppercase tracking-wide">ATM Striking Highlighted</span>
          </div>
          <OptionChainTable rows={filteredRows} spotPrice={underlyingValue} />
        </div>
      </FadeIn>
    </div>
  );
}
