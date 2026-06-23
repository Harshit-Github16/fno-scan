import React from 'react';
import { fetchOptionChain } from '@/lib/nse';
import StatCard from '@/components/ui/StatCard';
import Table from '@/components/ui/Table';
import FadeIn from '@/components/ui/FadeIn';

export const metadata = {
  title: 'Max Pain Calculator - F&O Scan',
  description: 'Evaluate index strikes where cumulative option writers liability is lowest on expiry.',
};

export default async function MaxPainPage(props) {
  const searchParams = await props.searchParams;
  const symbol = searchParams.symbol || 'NIFTY';
  const data = await fetchOptionChain(symbol);

  const rows = data.records?.data || [];
  const underlyingValue = data.records?.underlyingValue || 0;

  // Compute pain points across strikes
  // For each potential expiry price (which is one of the strike prices), compute total pain
  let minPain = Infinity;
  let maxPainStrike = 0;
  const painPoints = [];

  // Use a subset of strikes around ATM to save performance
  const spotPrice = underlyingValue;
  const activeStrikes = rows.filter(r => Math.abs(r.strikePrice - spotPrice) < (symbol === 'NIFTY' ? 500 : 1500));

  activeStrikes.forEach(targetStrike => {
    let callPain = 0;
    let putPain = 0;

    activeStrikes.forEach(option => {
      const strike = option.strikePrice;
      const callOI = option.CE?.openInterest || 0;
      const putOI = option.PE?.openInterest || 0;

      // Call buyer profit/pain if market expires at targetStrike
      if (targetStrike > strike) {
        callPain += (targetStrike - strike) * callOI;
      }
      // Put buyer profit/pain if market expires at targetStrike
      if (targetStrike < strike) {
        putPain += (strike - targetStrike) * putOI;
      }
    });

    const totalPain = callPain + putPain;
    painPoints.push({
      strike: targetStrike.strikePrice,
      totalPain,
      callPain,
      putPain
    });

    if (totalPain < minPain) {
      minPain = totalPain;
      maxPainStrike = targetStrike.strikePrice;
    }
  });

  const painData = [
    { name: symbol, spotPrice: underlyingValue, maxPain: maxPainStrike, minPain: minPain }
  ];

  const columns = [
    { header: 'Symbol', accessor: 'name', render: (val) => <span className="font-extrabold">{val}</span> },
    { header: 'Spot Price', accessor: 'spotPrice', render: (val) => `₹${val.toLocaleString('en-IN')}`, align: 'right' },
    { header: 'Max Pain Strike', accessor: 'maxPain', render: (val) => <span className="font-black text-brand-gold">₹{val?.toLocaleString('en-IN')}</span>, align: 'right' },
    { header: 'Cumulative Loss Value', accessor: 'minPain', render: (val) => val?.toLocaleString('en-IN') || '-', align: 'right' }
  ];

  return (
    <div className="space-y-8">
      <FadeIn>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Max Pain Calculator</h1>
            <p className="text-xs text-text-secondary mt-1">Live calculation of option contract expiry concentration threshold.</p>
          </div>
          <div className="flex items-center gap-2">
            <a href="?symbol=NIFTY" className={`px-4 py-2 rounded-lg text-xs font-bold border ${symbol === 'NIFTY' ? 'bg-brand-gold/15 border-brand-gold text-brand-gold' : 'border-border-custom bg-bg-secondary'}`}>NIFTY</a>
            <a href="?symbol=BANKNIFTY" className={`px-4 py-2 rounded-lg text-xs font-bold border ${symbol === 'BANKNIFTY' ? 'bg-brand-gold/15 border-brand-gold text-brand-gold' : 'border-border-custom bg-bg-secondary'}`}>BANKNIFTY</a>
          </div>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <FadeIn delay={0.1}>
          <StatCard title="Max Pain Level" value={`₹${maxPainStrike.toLocaleString('en-IN')}`} subtitle={`Expected expiry magnet for ${symbol}`} />
        </FadeIn>
        <FadeIn delay={0.2}>
          <StatCard title="Current Spot" value={`₹${underlyingValue.toLocaleString('en-IN')}`} subtitle="Underlying Index Value" />
        </FadeIn>
        <FadeIn delay={0.3}>
          <StatCard title="Calculated Range" value="Live" subtitle="Computed from active contracts" />
        </FadeIn>
      </div>

      <FadeIn delay={0.4}>
        <div className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-text-secondary">Pain Level Computations</h2>
          <Table columns={columns} data={painData} />
        </div>
      </FadeIn>
    </div>
  );
}
