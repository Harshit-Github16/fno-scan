'use client';

import React, { useState, useEffect, use } from 'react';
import { getLiveOptionChain } from '@/app/actions';
import StatCard from '@/components/ui/StatCard';
import FadeIn from '@/components/ui/FadeIn';
import OptionChainTable from '@/components/OptionChainTable';
import ShimmerLoader from '@/components/ui/ShimmerLoader';
import { RefreshCw, ShieldAlert } from 'lucide-react';

export default function OptionChainPage(props) {
  const searchParams = use(props.searchParams);
  const symbol = searchParams.symbol || 'NIFTY';
  
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const loadData = async (showSyncIndicator = false) => {
    if (showSyncIndicator) setIsRefreshing(true);
    else setLoading(true);

    const result = await getLiveOptionChain(symbol);
    if (result && result.success && result.data) {
      setData(result.data);
    } else {
      // Set data to null so it stays in loading/shimmer state or shows retry
      setData(null);
    }
    
    setLoading(false);
    setIsRefreshing(false);
  };

  useEffect(() => {
    loadData();
  }, [symbol]);

  const underlyingValue = data?.records?.underlyingValue || 0;
  const timestamp = data?.records?.timestamp || '';
  const rows = data?.records?.data || [];

  // Filter strikes to show a reasonable window around ATM for maximum readability
  const step = symbol === 'NIFTY' ? 50 : 100;
  const baseStrike = Math.round(underlyingValue / step) * step;
  const range = symbol === 'NIFTY' ? 10 * step : 15 * step;
  const filteredRows = rows.filter(r => Math.abs(r.strikePrice - baseStrike) <= range);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-8 py-6">
      <FadeIn>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Live Option Chain</h1>
            <p className="text-xs text-text-secondary mt-1">
              {loading || !data 
                ? 'Connecting to NSE Live Feed...' 
                : `Real-time derivatives terminal feed • Last updated: ${timestamp}`
              }
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a href="?symbol=NIFTY" className={`px-4 py-2 rounded-lg text-xs font-bold border ${symbol === 'NIFTY' ? 'bg-brand-gold/15 border-brand-gold text-brand-gold' : 'border-border-custom bg-bg-secondary'}`}>NIFTY</a>
            <a href="?symbol=BANKNIFTY" className={`px-4 py-2 rounded-lg text-xs font-bold border ${symbol === 'BANKNIFTY' ? 'bg-brand-gold/15 border-brand-gold text-brand-gold' : 'border-border-custom bg-bg-secondary'}`}>BANKNIFTY</a>
            <button 
              onClick={() => loadData(true)}
              disabled={isRefreshing || loading}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold border border-border-custom bg-bg-secondary hover:border-brand-gold/60 transition-all disabled:opacity-50"
            >
              <RefreshCw size={12} className={isRefreshing ? 'animate-spin' : ''} />
              <span>Sync Feed</span>
            </button>
          </div>
        </div>
      </FadeIn>

      {/* Loading Shimmer State */}
      {(loading || !data) ? (
        <div className="space-y-8">
          <div className="bg-brand-gold/5 border border-brand-gold/20 p-4 rounded-xl flex items-start gap-3">
            <ShieldAlert className="text-brand-gold shrink-0 mt-0.5" size={16} />
            <div className="text-xs">
              <span className="font-bold text-brand-gold">Real-time Connection pending:</span> The terminal is establishing a fresh NSE session. If the connection remains pending, click <span className="font-bold cursor-pointer underline text-brand-gold" onClick={() => loadData(true)}>Sync Feed</span> to retry the handshake.
            </div>
          </div>
          <ShimmerLoader type="cards" />
          <ShimmerLoader type="table" />
        </div>
      ) : (
        <>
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
        </>
      )}
    </div>
  );
}
