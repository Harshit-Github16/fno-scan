'use client';

import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  RefreshCw, 
  Calendar,
  Building,
  ArrowUpRight,
  ArrowDownRight,
  ShieldAlert
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getLiveFiiDiiData } from '@/app/actions';
import FadeIn from '@/components/ui/FadeIn';
import ShimmerLoader from '@/components/ui/ShimmerLoader';

export default function FiiDiiPage() {
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const [historicalData, setHistoricalData] = useState([]);
  const [cashMarketData, setCashMarketData] = useState([]);
  const [derivData, setDerivData] = useState([]);

  const loadRealTimeData = async (showSyncIndicator = false) => {
    if (showSyncIndicator) setIsRefreshing(true);
    else setLoading(true);

    const result = await getLiveFiiDiiData();

    if (result && result.success && result.data) {
      const rawData = result.data;
      
      // Parse FII/DII data fields returned by NSE
      // Typically returns an array of daily activity objects
      const parsedCash = [
        { type: 'FII Cash Market', buy: rawData[0]?.buyValue || 0, sell: rawData[0]?.sellValue || 0, net: rawData[0]?.netValue || 0 },
        { type: 'DII Cash Market', buy: rawData[1]?.buyValue || 0, sell: rawData[1]?.sellValue || 0, net: rawData[1]?.netValue || 0 }
      ];

      setCashMarketData(parsedCash);
      
      // Populate historical data if returned by NSE
      const history = rawData.slice(0, 8).map(day => ({
        date: day.date || '',
        FII: day.fiiNet || 0,
        DII: day.diiNet || 0
      })).reverse();
      
      setHistoricalData(history);
      setLastUpdated(new Date());
    } else {
      // Force null/empty so it stays in loading/shimmer state as requested
      setCashMarketData([]);
    }

    setLoading(false);
    setIsRefreshing(false);
  };

  useEffect(() => {
    loadRealTimeData();
  }, []);

  const fiiNetToday = cashMarketData[0]?.net || 0;
  const diiNetToday = cashMarketData[1]?.net || 0;
  const combinedNetToday = parseFloat((fiiNetToday + diiNetToday).toFixed(2));

  // If loading or data is empty due to API block, show the shimmer loading states
  if (loading || cashMarketData.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-8 py-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-text-primary">FII &amp; DII Institutional Flows</h1>
            <p className="text-xs text-text-secondary mt-1">Connecting to NSE institutional participation feeds...</p>
          </div>
          <button 
            onClick={() => loadRealTimeData(true)}
            disabled={isRefreshing}
            className="flex items-center gap-2 self-start sm:self-center px-4 py-2 text-xs font-bold text-text-primary bg-bg-secondary border border-border-custom hover:border-brand-gold/60 rounded-xl transition-all disabled:opacity-50"
          >
            <RefreshCw size={14} className={isRefreshing ? 'animate-spin' : ''} />
            <span>Sync Flows</span>
          </button>
        </div>

        <div className="bg-brand-gold/5 border border-brand-gold/20 p-4 rounded-xl flex items-start gap-3">
          <ShieldAlert className="text-brand-gold shrink-0 mt-0.5" size={16} />
          <div className="text-xs">
            <span className="font-bold text-brand-gold">Real-time Connection pending:</span> The terminal is establishing a session to fetch FII/DII daily data. If the connection remains pending, click <span className="font-bold cursor-pointer underline text-brand-gold" onClick={() => loadRealTimeData(true)}>Sync Flows</span> to retry.
          </div>
        </div>

        <ShimmerLoader type="cards" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ShimmerLoader type="chart" />
          </div>
          <div>
            <ShimmerLoader type="table" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-8 py-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-text-primary flex items-center gap-2">
            FII &amp; DII Institutional Flows <span className="text-xs bg-brand-gold/15 text-brand-gold px-2 py-0.5 rounded font-extrabold uppercase tracking-wide">Live Feed</span>
          </h1>
          <p className="text-xs text-text-secondary mt-1">
            Track daily market participation flows of Foreign Institutional Investors (FII) and Domestic Institutional Investors (DII) in Crores (₹).
          </p>
        </div>

        <button 
          onClick={() => loadRealTimeData(true)}
          disabled={isRefreshing}
          className="flex items-center gap-2 self-start sm:self-center px-4 py-2 text-xs font-bold text-text-primary bg-bg-secondary border border-border-custom hover:border-brand-gold/60 rounded-xl transition-all shadow-sm active:scale-95 disabled:opacity-50"
        >
          <RefreshCw size={14} className={isRefreshing ? 'animate-spin' : ''} />
          <span>{isRefreshing ? 'Syncing...' : 'Sync Flows'}</span>
        </button>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* FII Net flow card */}
        <FadeIn delay={0.05}>
          <div className="p-6 bg-bg-secondary border border-border-custom rounded-xl relative overflow-hidden shadow-sm hover:border-brand-gold/20 transition-all">
            <div className="flex justify-between items-start text-xs font-semibold text-text-secondary">
              <span>FII NET FLOW TODAY</span>
              <Building size={14} className="text-brand-gold" />
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className={`text-2xl font-black ${fiiNetToday >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                {fiiNetToday >= 0 ? '+' : ''}{fiiNetToday.toLocaleString('en-IN', { minimumFractionDigits: 2 })} Cr
              </span>
              <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded ${fiiNetToday >= 0 ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                {fiiNetToday >= 0 ? 'Net Buyer' : 'Net Seller'}
              </span>
            </div>
            <div className="mt-2 text-[10px] text-text-secondary">
              Cash Segment • Updated {lastUpdated.toLocaleDateString()}
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-gold to-yellow-500" />
          </div>
        </FadeIn>

        {/* DII Net flow card */}
        <FadeIn delay={0.1}>
          <div className="p-6 bg-bg-secondary border border-border-custom rounded-xl relative overflow-hidden shadow-sm hover:border-brand-gold/20 transition-all">
            <div className="flex justify-between items-start text-xs font-semibold text-text-secondary">
              <span>DII NET FLOW TODAY</span>
              <Building size={14} className="text-text-secondary" />
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className={`text-2xl font-black ${diiNetToday >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                {diiNetToday >= 0 ? '+' : ''}{diiNetToday.toLocaleString('en-IN', { minimumFractionDigits: 2 })} Cr
              </span>
              <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded ${diiNetToday >= 0 ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                {diiNetToday >= 0 ? 'Net Buyer' : 'Net Seller'}
              </span>
            </div>
            <div className="mt-2 text-[10px] text-text-secondary">
              Cash Segment • Updated {lastUpdated.toLocaleDateString()}
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-500" />
          </div>
        </FadeIn>

        {/* Combined Institutional Flow Card */}
        <FadeIn delay={0.15}>
          <div className="p-6 bg-bg-secondary border border-border-custom rounded-xl relative overflow-hidden shadow-sm hover:border-brand-gold/20 transition-all">
            <div className="flex justify-between items-start text-xs font-semibold text-text-secondary">
              <span>COMBINED INSTITUTIONAL NET</span>
              <Calendar size={14} className="text-text-secondary" />
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className={`text-2xl font-black ${combinedNetToday >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                {combinedNetToday >= 0 ? '+' : ''}{combinedNetToday.toLocaleString('en-IN', { minimumFractionDigits: 2 })} Cr
              </span>
              <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded ${combinedNetToday >= 0 ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                {combinedNetToday >= 0 ? 'Bullish Flow' : 'Bearish Flow'}
              </span>
            </div>
            <div className="mt-2 text-[10px] text-text-secondary">
              Combined cumulative cash flow momentum
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-500" />
          </div>
        </FadeIn>
      </div>

      {/* Main Flow Graphs & Data Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recharts Bar Chart */}
        <div className="lg:col-span-2 bg-bg-secondary border border-border-custom rounded-xl p-6 shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-sm font-bold text-text-primary uppercase tracking-wide">Historical Flow Tracking</h2>
            <span className="text-[10px] font-mono bg-bg-primary border border-border-custom text-text-secondary px-2.5 py-1 rounded">Daily Net Flow (₹ Crores)</span>
          </div>

          <div className="w-full h-[320px]">
            {historicalData.length > 0 && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={historicalData} margin={{ top: 20, right: 10, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border-custom/40" />
                  <XAxis dataKey="date" className="text-[9px] font-mono fill-text-secondary" tickLine={false} />
                  <YAxis className="text-[9px] font-mono fill-text-secondary" axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'var(--bg-secondary)', 
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-primary)',
                      borderRadius: '8px',
                      fontSize: '11px',
                      fontFamily: 'monospace'
                    }} 
                  />
                  <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
                  <Bar dataKey="FII" name="FII Net Flow" fill="var(--brand-gold)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="DII" name="DII Net Flow" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* F&O Derivative Activity Table */}
        <div className="bg-bg-secondary border border-border-custom rounded-xl p-6 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <h2 className="text-sm font-bold text-text-primary uppercase tracking-wide">FII Derivatives Activity</h2>
            <p className="text-[11px] text-text-secondary leading-relaxed">
              FII transaction volumes and net values in the derivatives market (weekly options, index/stock futures).
            </p>

            <div className="space-y-3 pt-2">
              {derivData.map((row, idx) => {
                const isNetBuy = row.net >= 0;
                return (
                  <div key={idx} className="flex justify-between items-center border-b border-border-custom/50 pb-2.5 last:border-0 last:pb-0">
                    <div>
                      <div className="text-xs font-bold text-text-primary">{row.segment}</div>
                      <div className="text-[9px] text-text-secondary">Buy: {row.buy.toFixed(0)} • Sell: {row.sell.toFixed(0)}</div>
                    </div>
                    <div className="text-right">
                      <div className={`text-xs font-mono font-bold ${isNetBuy ? 'text-emerald-500' : 'text-rose-500'}`}>
                        {isNetBuy ? '+' : ''}{row.net.toLocaleString('en-IN', { minimumFractionDigits: 1 })} Cr
                      </div>
                      <div className="text-[9px] font-semibold text-text-secondary flex items-center justify-end">
                        {isNetBuy ? <ArrowUpRight size={10} className="text-emerald-500" /> : <ArrowDownRight size={10} className="text-rose-500" />}
                        <span>{isNetBuy ? 'Long' : 'Short'}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Cash Market Activity Detailed Table */}
      <div className="bg-bg-secondary border border-border-custom rounded-xl p-6 shadow-sm space-y-4">
        <h2 className="text-sm font-bold text-text-primary uppercase tracking-wide">Cash Market Dynamics (Intraday Detail)</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-border-custom text-text-secondary uppercase text-[10px] tracking-wider">
                <th className="py-3 px-4 font-extrabold">Institutional Agent</th>
                <th className="py-3 px-4 text-right font-extrabold">Gross Buy Value (₹ Cr)</th>
                <th className="py-3 px-4 text-right font-extrabold">Gross Sell Value (₹ Cr)</th>
                <th className="py-3 px-4 text-right font-extrabold">Net Flow Value (₹ Cr)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-custom/60 text-text-primary font-medium">
              {cashMarketData.map((row, idx) => {
                const isPositive = row.net >= 0;
                return (
                  <tr key={idx} className="hover:bg-bg-primary/45 transition-colors">
                    <td className="py-3.5 px-4 font-bold">{row.type}</td>
                    <td className="py-3.5 px-4 text-right font-mono">{row.buy.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                    <td className="py-3.5 px-4 text-right font-mono">{row.sell.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                    <td className={`py-3.5 px-4 text-right font-mono font-bold ${isPositive ? 'text-emerald-500' : 'text-rose-500'}`}>
                      {isPositive ? '+' : ''}{row.net.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
