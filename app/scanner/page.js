import React from 'react';
import { fetchSpurts } from '@/lib/nse';
import Table from '@/components/ui/Table';
import StatCard from '@/components/ui/StatCard';
import FadeIn from '@/components/ui/FadeIn';

export const metadata = {
  title: 'F&O Build-up Scanner - F&O Scan',
  description: 'Identify derivatives segment signals instantly: Long Build-up, Short Build-up, Short Covering, and Long Unwinding.',
};

export default async function ScannerPage() {
  const { data: rows } = await fetchSpurts();

  // Categorize
  const longBuildUp = rows.filter(r => r.buildUp === 'Long Build-up');
  const shortBuildUp = rows.filter(r => r.buildUp === 'Short Build-up');
  const shortCovering = rows.filter(r => r.buildUp === 'Short Covering');
  const longUnwinding = rows.filter(r => r.buildUp === 'Long Unwinding');

  const columns = [
    { header: 'Symbol', accessor: 'symbol', render: (val) => <span className="font-extrabold text-text-primary">{val}</span> },
    { header: 'LTP', accessor: 'ltp', render: (val) => `₹${val.toLocaleString('en-IN')}`, align: 'right' },
    { 
      header: 'Price Chg%', 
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
      header: 'OI Chg%', 
      accessor: 'oiChange', 
      render: (val) => (
        <span className={`font-bold ${val >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
          {val >= 0 ? '+' : ''}{val}%
        </span>
      ), 
      align: 'right' 
    },
    { 
      header: 'Signal', 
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
          <h1 className="text-3xl font-extrabold tracking-tight">F&amp;O Build-up Scanner</h1>
          <p className="text-xs text-text-secondary mt-1">Real-time open interest momentum scanner across NSE stock derivatives.</p>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <FadeIn delay={0.1}>
          <StatCard title="Long Build-up" value={longBuildUp.length} subtitle="Bullish momentum" />
        </FadeIn>
        <FadeIn delay={0.2}>
          <StatCard title="Short Build-up" value={shortBuildUp.length} subtitle="Bearish pressure" />
        </FadeIn>
        <FadeIn delay={0.3}>
          <StatCard title="Short Covering" value={shortCovering.length} subtitle="Sellers exits" />
        </FadeIn>
        <FadeIn delay={0.4}>
          <StatCard title="Long Unwinding" value={longUnwinding.length} subtitle="Buyers exits" />
        </FadeIn>
      </div>

      <FadeIn delay={0.5}>
        <div className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-text-secondary">Scanned Derivative Activities</h2>
          <Table columns={columns} data={rows} />
        </div>
      </FadeIn>
    </div>
  );
}
