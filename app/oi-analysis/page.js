import React from 'react';
import { fetchOptionChain } from '@/lib/nse';
import StatCard from '@/components/ui/StatCard';
import Table from '@/components/ui/Table';
import FadeIn from '@/components/ui/FadeIn';
import OIChart from '@/components/OIChart';

export const metadata = {
  title: 'Open Interest (OI) Analysis - F&O Scan',
  description: 'Evaluate multi-strike Call and Put option open interest distribution and shifts on indices.',
};

export default async function OiAnalysisPage(props) {
  const searchParams = await props.searchParams;
  const symbol = searchParams.symbol || 'NIFTY';
  const data = await fetchOptionChain(symbol);

  const rows = data.records?.data || [];
  const underlyingValue = data.records?.underlyingValue || 0;

  // Filter strikes around ATM for the chart to make it visual and performant
  const spotPrice = underlyingValue;
  const activeStrikes = rows.filter(r => Math.abs(r.strikePrice - spotPrice) < (symbol === 'NIFTY' ? 400 : 1000));

  const columns = [
    { header: 'Strike Price', accessor: 'strikePrice', render: (val) => <span className="font-extrabold">{val}</span> },
    { header: 'Call OI (Contracts)', accessor: 'CE', render: (val) => val?.openInterest?.toLocaleString('en-IN') || '-', align: 'right' },
    { header: 'Put OI (Contracts)', accessor: 'PE', render: (val) => val?.openInterest?.toLocaleString('en-IN') || '-', align: 'right' },
    { 
      header: 'OI Diff (PE - CE)', 
      accessor: 'strikePrice', 
      render: (val, row) => {
        const diff = (row.PE?.openInterest || 0) - (row.CE?.openInterest || 0);
        return (
          <span className={`font-bold ${diff >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
            {diff >= 0 ? '+' : ''}{diff.toLocaleString('en-IN')}
          </span>
        );
      },
      align: 'right'
    }
  ];

  return (
    <div className="space-y-8">
      <FadeIn>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Open Interest (OI) Analysis</h1>
            <p className="text-xs text-text-secondary mt-1">Multi-strike Call vs. Put open interest distribution analysis.</p>
          </div>
          <div className="flex items-center gap-2">
            <a href="?symbol=NIFTY" className={`px-4 py-2 rounded-lg text-xs font-bold border ${symbol === 'NIFTY' ? 'bg-brand-gold/15 border-brand-gold text-brand-gold' : 'border-border-custom bg-bg-secondary'}`}>NIFTY</a>
            <a href="?symbol=BANKNIFTY" className={`px-4 py-2 rounded-lg text-xs font-bold border ${symbol === 'BANKNIFTY' ? 'bg-brand-gold/15 border-brand-gold text-brand-gold' : 'border-border-custom bg-bg-secondary'}`}>BANKNIFTY</a>
          </div>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <FadeIn delay={0.1}>
          <StatCard title="Total Call OI" value={rows.reduce((acc, r) => acc + (r.CE?.openInterest || 0), 0).toLocaleString('en-IN')} subtitle="Call writing resistance" />
        </FadeIn>
        <FadeIn delay={0.2}>
          <StatCard title="Index Spot Price" value={`₹${underlyingValue.toLocaleString('en-IN')}`} subtitle="Underlying Index Spot" />
        </FadeIn>
        <FadeIn delay={0.3}>
          <StatCard title="Total Put OI" value={rows.reduce((acc, r) => acc + (r.PE?.openInterest || 0), 0).toLocaleString('en-IN')} subtitle="Put writing support" />
        </FadeIn>
      </div>

      <FadeIn delay={0.4}>
        <div className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-text-secondary">OI Call/Put Distribution Chart (ATM Strikes Range)</h2>
          <OIChart data={activeStrikes} />
        </div>
      </FadeIn>

      <FadeIn delay={0.5}>
        <div className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-text-secondary">Strike Wise OI Metrics</h2>
          <Table columns={columns} data={activeStrikes} />
        </div>
      </FadeIn>
    </div>
  );
}
