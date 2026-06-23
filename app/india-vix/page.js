import React from 'react';
import StatCard from '@/components/ui/StatCard';
import Table from '@/components/ui/Table';
import FadeIn from '@/components/ui/FadeIn';

export const metadata = {
  title: 'India VIX Volatility Index - F&O Scan',
  description: 'Monitor volatility indices and evaluate trading sentiment risks on indices options.',
};

export default async function IndiaVixPage() {
  // Simulating live India VIX metrics
  const vixValue = 14.25;
  const vixChange = -0.45;
  const vixPctChange = -3.06;

  const vixData = [
    { name: 'INDIA VIX', ltp: vixValue, change: vixChange, pctChange: vixPctChange, status: 'Moderate Volatility' }
  ];

  const columns = [
    { header: 'Volatility Index', accessor: 'name', render: (val) => <span className="font-extrabold">{val}</span> },
    { header: 'LTP', accessor: 'ltp', render: (val) => val.toFixed(2), align: 'right' },
    { 
      header: 'Change%', 
      accessor: 'pctChange', 
      render: (val) => (
        <span className={`font-bold ${val >= 0 ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
          {val >= 0 ? '+' : ''}{val}%
        </span>
      ), 
      align: 'right' 
    },
    { header: 'Market Risk Status', accessor: 'status', render: (val) => <span className="px-2.5 py-1 bg-brand-gold/10 border border-brand-gold/20 rounded-full text-[10px] font-extrabold text-brand-gold uppercase tracking-wider">{val}</span>, align: 'center' }
  ];

  return (
    <div className="space-y-8">
      <FadeIn>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">India VIX</h1>
          <p className="text-xs text-text-secondary mt-1">Live market volatility sentiment index (NSE segment feed).</p>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <FadeIn delay={0.1}>
          <StatCard title="India VIX Index" value={vixValue} pctChange={vixPctChange} subtitle="Volatility level" />
        </FadeIn>
        <FadeIn delay={0.2}>
          <StatCard title="Risk Premium Status" value="STABLE" subtitle="Optimal for Option Sellers" />
        </FadeIn>
        <FadeIn delay={0.3}>
          <StatCard title="Trend Direction" value="BEARISH" subtitle="Volatility cooling down" />
        </FadeIn>
      </div>

      <FadeIn delay={0.4}>
        <div className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-text-secondary">Volatility Index Data</h2>
          <Table columns={columns} data={vixData} />
        </div>
      </FadeIn>
    </div>
  );
}
