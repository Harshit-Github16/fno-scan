import React from 'react';
import { fetchSpurts } from '@/lib/nse';
import Table from '@/components/ui/Table';
import StatCard from '@/components/ui/StatCard';
import FadeIn from '@/components/ui/FadeIn';

export const metadata = {
  title: 'F&O Segment Stocks Tracker - F&O Scan',
  description: 'List of all F&O segment stocks with active trading volume, price change, and PCR ratios.',
};

export default async function FnoStocksPage() {
  const { data: rows } = await fetchSpurts();

  const columns = [
    { header: 'Stock Symbol', accessor: 'symbol', render: (val) => <span className="font-extrabold text-text-primary">{val}</span> },
    { header: 'LTP', accessor: 'ltp', render: (val) => `₹${val.toLocaleString('en-IN')}`, align: 'right' },
    { 
      header: 'Change%', 
      accessor: 'pctChange', 
      render: (val) => (
        <span className={`font-bold ${val >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
          {val >= 0 ? '+' : ''}{val}%
        </span>
      ), 
      align: 'right' 
    },
    { header: 'Open Interest', accessor: 'openInterest', render: (val) => val.toLocaleString('en-IN'), align: 'right' },
    { 
      header: 'OI Change%', 
      accessor: 'oiChange', 
      render: (val) => (
        <span className={`font-bold ${val >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
          {val >= 0 ? '+' : ''}{val}%
        </span>
      ), 
      align: 'right' 
    },
    { 
      header: 'Build-up Signal', 
      accessor: 'buildUp', 
      render: (val) => {
        let badgeColor = 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
        if (val === 'Short Build-up') badgeColor = 'bg-rose-500/10 text-rose-500 border-rose-500/20';
        if (val === 'Short Covering') badgeColor = 'bg-teal-500/10 text-teal-500 border-teal-500/20';
        if (val === 'Long Unwinding') badgeColor = 'bg-amber-500/10 text-amber-500 border-amber-500/20';
        return (
          <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold border uppercase tracking-wider ${badgeColor}`}>
            {val}
          </span>
        );
      },
      align: 'center'
    }
  ];

  return (
    <div className="space-y-8">
      <FadeIn>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">F&amp;O Segment Stocks</h1>
          <p className="text-xs text-text-secondary mt-1">Live metrics across all NSE Derivatives stock segment listings.</p>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <FadeIn delay={0.1}>
          <StatCard title="Total F&O Stocks" value={rows.length} subtitle="Active stocks analyzed" />
        </FadeIn>
        <FadeIn delay={0.2}>
          <StatCard title="Top Gainer" value={rows[0]?.symbol || 'N/A'} subtitle={`LTP: ₹${rows[0]?.ltp || 0}`} />
        </FadeIn>
        <FadeIn delay={0.3}>
          <StatCard title="OI Spurts Status" value="LIVE" subtitle="Updates every 15s" />
        </FadeIn>
      </div>

      <FadeIn delay={0.4}>
        <div className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-text-secondary">F&amp;O Stocks Directory</h2>
          <Table columns={columns} data={rows} />
        </div>
      </FadeIn>
    </div>
  );
}
