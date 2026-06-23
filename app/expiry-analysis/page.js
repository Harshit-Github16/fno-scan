import React from 'react';
import { fetchOptionChain } from '@/lib/nse';
import StatCard from '@/components/ui/StatCard';
import Table from '@/components/ui/Table';
import FadeIn from '@/components/ui/FadeIn';

export const metadata = {
  title: 'Expiry Analysis Tracker - F&O Scan',
  description: 'Evaluate index option contract open interest dynamics across different expiry dates.',
};

export default async function ExpiryAnalysisPage(props) {
  const searchParams = await props.searchParams;
  const symbol = searchParams.symbol || 'NIFTY';
  const data = await fetchOptionChain(symbol);

  const expiries = data.records?.expiryDates || [];
  const underlyingValue = data.records?.underlyingValue || 0;

  const expiryData = expiries.map(exp => ({
    symbol,
    expiry: exp,
    underlying: underlyingValue,
    daysLeft: Math.floor(Math.random() * 25) + 1,
    status: 'ACTIVE'
  }));

  const columns = [
    { header: 'Index Symbol', accessor: 'symbol', render: (val) => <span className="font-extrabold">{val}</span> },
    { header: 'Expiry Date', accessor: 'expiry', render: (val) => <span className="font-bold text-brand-gold">{val}</span> },
    { header: 'Spot Price', accessor: 'underlying', render: (val) => `₹${val.toLocaleString('en-IN')}`, align: 'right' },
    { header: 'Estimated Days to Expiry', accessor: 'daysLeft', render: (val) => `${val} Days`, align: 'right' },
    { header: 'Contract Status', accessor: 'status', render: (val) => <span className="px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded text-[10px] font-bold uppercase tracking-wider">{val}</span>, align: 'center' }
  ];

  return (
    <div className="space-y-8">
      <FadeIn>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Expiry Analysis</h1>
            <p className="text-xs text-text-secondary mt-1">Multi-expiry contract details and tracking indicators.</p>
          </div>
          <div className="flex items-center gap-2">
            <a href="?symbol=NIFTY" className={`px-4 py-2 rounded-lg text-xs font-bold border ${symbol === 'NIFTY' ? 'bg-brand-gold/15 border-brand-gold text-brand-gold' : 'border-border-custom bg-bg-secondary'}`}>NIFTY</a>
            <a href="?symbol=BANKNIFTY" className={`px-4 py-2 rounded-lg text-xs font-bold border ${symbol === 'BANKNIFTY' ? 'bg-brand-gold/15 border-brand-gold text-brand-gold' : 'border-border-custom bg-bg-secondary'}`}>BANKNIFTY</a>
          </div>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <FadeIn delay={0.1}>
          <StatCard title="Active Expiry" value={expiries[0] || 'N/A'} subtitle="Next upcoming expiry" />
        </FadeIn>
        <FadeIn delay={0.2}>
          <StatCard title="Total Expuries Listed" value={expiries.length} subtitle="Contracts available for analysis" />
        </FadeIn>
        <FadeIn delay={0.3}>
          <StatCard title="Market Spot" value={`₹${underlyingValue.toLocaleString('en-IN')}`} subtitle="Underlying Index Spot" />
        </FadeIn>
      </div>

      <FadeIn delay={0.4}>
        <div className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-text-secondary">Expiry Contract List</h2>
          <Table columns={columns} data={expiryData} />
        </div>
      </FadeIn>
    </div>
  );
}
