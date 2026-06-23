import React from 'react';
import { fetchOptionChain } from '@/lib/nse';
import StatCard from '@/components/ui/StatCard';
import Table from '@/components/ui/Table';
import FadeIn from '@/components/ui/FadeIn';

export const metadata = {
  title: 'Put-Call Ratio (PCR) Analysis - F&O Scan',
  description: 'Evaluate overall market sentiment for NIFTY, BANKNIFTY with live PCR computation.',
};

export default async function PCRPage(props) {
  const searchParams = await props.searchParams;
  const symbol = searchParams.symbol || 'NIFTY';
  const data = await fetchOptionChain(symbol);
  
  const rows = data.records?.data || [];
  
  // Calculate total Put & Call OI
  let totalCallOI = 0;
  let totalPutOI = 0;
  rows.forEach(r => {
    if (r.CE) totalCallOI += r.CE.openInterest || 0;
    if (r.PE) totalPutOI += r.PE.openInterest || 0;
  });

  const pcr = totalCallOI > 0 ? parseFloat((totalPutOI / totalCallOI).toFixed(2)) : 0;
  
  let sentiment = 'Neutral';
  let sentimentColor = 'text-brand-gold';
  if (pcr > 1.1) {
    sentiment = 'Bullish (Put Writing Heavy)';
    sentimentColor = 'text-emerald-500';
  } else if (pcr < 0.75) {
    sentiment = 'Bearish (Call Writing Heavy)';
    sentimentColor = 'text-rose-500';
  }

  const indexData = [
    { name: symbol, callOI: totalCallOI, putOI: totalPutOI, pcr: pcr, sentiment: sentiment }
  ];

  const columns = [
    { header: 'Index Symbol', accessor: 'name', render: (val) => <span className="font-extrabold">{val}</span> },
    { header: 'Total Call OI', accessor: 'callOI', render: (val) => val.toLocaleString('en-IN'), align: 'right' },
    { header: 'Total Put OI', accessor: 'putOI', render: (val) => val.toLocaleString('en-IN'), align: 'right' },
    { header: 'PCR (Put/Call)', accessor: 'pcr', render: (val) => <span className="font-black text-brand-gold">{val}</span>, align: 'right' },
    { 
      header: 'Sentiment', 
      accessor: 'sentiment', 
      render: (val) => (
        <span className={`font-bold ${sentimentColor}`}>
          {val}
        </span>
      ), 
      align: 'center' 
    }
  ];

  return (
    <div className="space-y-8">
      <FadeIn>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">PCR Analysis</h1>
            <p className="text-xs text-text-secondary mt-1">Live Put-Call Ratio (PCR) sentiment calculator for index derivatives.</p>
          </div>
          <div className="flex items-center gap-2">
            <a href="?symbol=NIFTY" className={`px-4 py-2 rounded-lg text-xs font-bold border ${symbol === 'NIFTY' ? 'bg-brand-gold/15 border-brand-gold text-brand-gold' : 'border-border-custom bg-bg-secondary'}`}>NIFTY</a>
            <a href="?symbol=BANKNIFTY" className={`px-4 py-2 rounded-lg text-xs font-bold border ${symbol === 'BANKNIFTY' ? 'bg-brand-gold/15 border-brand-gold text-brand-gold' : 'border-border-custom bg-bg-secondary'}`}>BANKNIFTY</a>
          </div>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <FadeIn delay={0.1}>
          <StatCard title="PCR Value" value={pcr} subtitle={`Put OI / Call OI (${symbol})`} />
        </FadeIn>
        <FadeIn delay={0.2}>
          <StatCard title="Total Segment OI" value={(totalCallOI + totalPutOI).toLocaleString('en-IN')} subtitle="Combined Contracts" />
        </FadeIn>
        <FadeIn delay={0.3}>
          <StatCard title="Market Sentiment" value={pcr > 1.0 ? 'BULLISH' : 'BEARISH'} subtitle={sentiment} />
        </FadeIn>
      </div>

      <FadeIn delay={0.4}>
        <div className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-text-secondary">Sentiment Summary</h2>
          <Table columns={columns} data={indexData} />
        </div>
      </FadeIn>
    </div>
  );
}
