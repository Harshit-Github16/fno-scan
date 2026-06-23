import React from 'react';
import { fetchOptionChain } from '@/lib/nse';
import StatCard from '@/components/ui/StatCard';
import Table from '@/components/ui/Table';
import FadeIn from '@/components/ui/FadeIn';

export const metadata = {
  title: 'Support & Resistance levels (OI) - F&O Scan',
  description: 'Compute major dynamic support and resistance thresholds on indices derived directly from active Open Interest (OI) concentrations.',
};

export default async function SupportResistancePage(props) {
  const searchParams = await props.searchParams;
  const symbol = searchParams.symbol || 'NIFTY';
  const data = await fetchOptionChain(symbol);

  const rows = data.records?.data || [];
  const underlyingValue = data.records?.underlyingValue || 0;

  // Compute Support (highest Put OI) and Resistance (highest Call OI)
  let maxCallOI = -1;
  let resistanceStrike = 0;
  let maxPutOI = -1;
  let supportStrike = 0;

  rows.forEach(r => {
    if (r.CE && r.CE.openInterest > maxCallOI) {
      maxCallOI = r.CE.openInterest;
      resistanceStrike = r.strikePrice;
    }
    if (r.PE && r.PE.openInterest > maxPutOI) {
      maxPutOI = r.PE.openInterest;
      supportStrike = r.strikePrice;
    }
  });

  const levelData = [
    {
      name: symbol,
      spotPrice: underlyingValue,
      support: supportStrike,
      supportOI: maxPutOI,
      resistance: resistanceStrike,
      resistanceOI: maxCallOI
    }
  ];

  const columns = [
    { header: 'Index Symbol', accessor: 'name', render: (val) => <span className="font-extrabold">{val}</span> },
    { header: 'Spot Price', accessor: 'spotPrice', render: (val) => `₹${val.toLocaleString('en-IN')}`, align: 'right' },
    { header: 'Major Support', accessor: 'support', render: (val, row) => <span className="font-black text-emerald-600 dark:text-emerald-400">₹{val.toLocaleString('en-IN')} (OI: {row.supportOI.toLocaleString('en-IN')})</span>, align: 'right' },
    { header: 'Major Resistance', accessor: 'resistance', render: (val, row) => <span className="font-black text-rose-600 dark:text-rose-400">₹{val.toLocaleString('en-IN')} (OI: {row.resistanceOI.toLocaleString('en-IN')})</span>, align: 'right' }
  ];

  return (
    <div className="space-y-8">
      <FadeIn>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Support &amp; Resistance Levels</h1>
            <p className="text-xs text-text-secondary mt-1">OI concentrations showing major dynamic demand and supply barriers.</p>
          </div>
          <div className="flex items-center gap-2">
            <a href="?symbol=NIFTY" className={`px-4 py-2 rounded-lg text-xs font-bold border ${symbol === 'NIFTY' ? 'bg-brand-gold/15 border-brand-gold text-brand-gold' : 'border-border-custom bg-bg-secondary'}`}>NIFTY</a>
            <a href="?symbol=BANKNIFTY" className={`px-4 py-2 rounded-lg text-xs font-bold border ${symbol === 'BANKNIFTY' ? 'bg-brand-gold/15 border-brand-gold text-brand-gold' : 'border-border-custom bg-bg-secondary'}`}>BANKNIFTY</a>
          </div>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <FadeIn delay={0.1}>
          <StatCard title="Major Support" value={`₹${supportStrike.toLocaleString('en-IN')}`} subtitle={`Put OI Concentration: ${maxPutOI.toLocaleString('en-IN')}`} />
        </FadeIn>
        <FadeIn delay={0.2}>
          <StatCard title="Current Index Price" value={`₹${underlyingValue.toLocaleString('en-IN')}`} subtitle="Underlying Index Spot" />
        </FadeIn>
        <FadeIn delay={0.3}>
          <StatCard title="Major Resistance" value={`₹${resistanceStrike.toLocaleString('en-IN')}`} subtitle={`Call OI Concentration: ${maxCallOI.toLocaleString('en-IN')}`} />
        </FadeIn>
      </div>

      <FadeIn delay={0.4}>
        <div className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-text-secondary">S&amp;R OI Threshold Table</h2>
          <Table columns={columns} data={levelData} />
        </div>
      </FadeIn>
    </div>
  );
}
