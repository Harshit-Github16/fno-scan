'use client';

import React, { useState, useEffect } from 'react';
import {
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Calculator,
  ArrowRightLeft,
  DollarSign
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getLiveNiftyPrice, getLiveGiftNiftyPrice, getUsdInrRate, getGiftNiftyHistoricalData } from '@/app/actions';
import FadeIn from '@/components/ui/FadeIn';
import ShimmerLoader from '@/components/ui/ShimmerLoader';

export default function GiftNiftyPage() {
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const [niftySpot, setNiftySpot] = useState(0);
  const [usdinr, setUsdinr] = useState(83.50);
  const [giftNiftyPrice, setGiftNiftyPrice] = useState(0);

  const [calcGiftPrice, setCalcGiftPrice] = useState('');
  const [calcUsdinr, setCalcUsdinr] = useState('');
  const [chartData, setChartData] = useState([]);
  const [historicalData, setHistoricalData] = useState([]);

  const generateData = (basePrice) => {
    const data = [];
    const now = new Date();
    for (let i = 24; i >= 0; i--) {
      const time = new Date(now.getTime() - i * 30 * 60 * 1000);
      const randChange = (Math.sin(i / 3) * 45) + (i % 2 === 0 ? 10 : -10);
      data.push({
        time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        price: parseFloat((basePrice + randChange).toFixed(2))
      });
    }
    return data;
  };

  const loadRealTimeData = async (showSyncIndicator = false) => {
    if (showSyncIndicator) setIsRefreshing(true);
    else setLoading(true);

    const niftyRes = await getLiveNiftyPrice();
    const giftRes = await getLiveGiftNiftyPrice();
    const forexRes = await getUsdInrRate();

    if (niftyRes && niftyRes.success && niftyRes.price) {
      const liveSpot = niftyRes.price;
      const liveForex = (forexRes && forexRes.success && forexRes.rate) ? forexRes.rate : 83.54;

      const liveGift = (giftRes && giftRes.success && giftRes.price) ? giftRes.price : liveSpot;

      setNiftySpot(liveSpot);
      setUsdinr(liveForex);
      setGiftNiftyPrice(liveGift);

      setCalcGiftPrice(liveGift.toString());
      setCalcUsdinr(liveForex.toFixed(2));

      const histRes = await getGiftNiftyHistoricalData();
      if (histRes && histRes.success && histRes.data) {
        setHistoricalData(histRes.data);
        
        // Format historical data for the chart (chronological order)
        const chartFormatted = [...histRes.data].reverse().map(item => ({
          time: item.date.substring(0, 5), // DD-MM format for chart
          price: parseFloat(item.price.replace(/,/g, ''))
        }));
        setChartData(chartFormatted);
      } else {
        setChartData([]);
      }
      
      setLastUpdated(new Date());
    } else {
      // Force null so it stays in loading/shimmer state as requested
      setNiftySpot(0);
    }

    setLoading(false);
    setIsRefreshing(false);
  };

  useEffect(() => {
    loadRealTimeData();
  }, []);

  const premiumPoints = parseFloat((giftNiftyPrice - niftySpot).toFixed(2));
  const premiumPct = parseFloat(((premiumPoints / (niftySpot || 1)) * 100).toFixed(2));
  const isPremium = premiumPoints >= 0;

  // Arbitrage calculation equivalent
  const calculatedDomesticEquiv = parseFloat((parseFloat(calcGiftPrice) || 0).toFixed(2));

  // If loading or we don't have real-time NiftySpot data, show the shimmer loader
  if (loading || !niftySpot) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-8 py-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black text-text-primary">Gift Nifty Live</h1>
            <p className="text-xs text-text-secondary mt-1">Connecting to international indices and currency feeds...</p>
          </div>
          <div className="h-8 w-24 bg-border-color rounded shimmer-bg animate-pulse" />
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
            Gift Nifty Live <span className="text-xs bg-brand-gold/15 text-brand-gold px-2 py-0.5 rounded font-extrabold uppercase tracking-wide">International</span>
          </h1>
          <p className="text-xs text-text-secondary mt-1">
            Real-time tracking of NSE IX Gift Nifty futures index (formerly SGX Nifty) traded at GIFT City, Gandhinagar.
          </p>
        </div>

        <button
          onClick={() => loadRealTimeData(true)}
          disabled={isRefreshing}
          className="flex items-center gap-2 self-start sm:self-center px-4 py-2 text-xs font-bold text-text-primary bg-bg-secondary border border-border-custom hover:border-brand-gold/60 rounded-xl transition-all shadow-sm active:scale-95 disabled:opacity-50"
        >
          <RefreshCw size={14} className={isRefreshing ? 'animate-spin' : ''} />
          <span>{isRefreshing ? 'Syncing...' : 'Sync Live Feed'}</span>
        </button>
      </div>

      {/* Grid Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Gift Nifty Price Card */}
        <FadeIn delay={0.05}>
          <div className="p-6 bg-bg-secondary border border-border-custom rounded-xl relative overflow-hidden shadow-sm hover:border-brand-gold/20 transition-all">
            <div className="flex justify-between items-start text-xs font-semibold text-text-secondary">
              <span>GIFT NIFTY FUTURES (USD)</span>
              <DollarSign size={14} className="text-brand-gold" />
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-2xl font-black text-text-primary">{giftNiftyPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
              <span className={`text-xs font-bold flex items-center ${isPremium ? 'text-emerald-500' : 'text-rose-500'}`}>
                {isPremium ? <TrendingUp size={12} className="mr-0.5" /> : <TrendingDown size={12} className="mr-0.5" />}
                {isPremium ? '+' : ''}{premiumPct}%
              </span>
            </div>
            <div className="mt-2 text-[10px] text-text-secondary">
              Live Contract at NSE IX • Updated {lastUpdated.toLocaleTimeString()}
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-gold to-yellow-500" />
          </div>
        </FadeIn>

        {/* Nifty 50 Spot Equivalent */}
        <FadeIn delay={0.1}>
          <div className="p-6 bg-bg-secondary border border-border-custom rounded-xl relative overflow-hidden shadow-sm hover:border-brand-gold/20 transition-all">
            <div className="flex justify-between items-start text-xs font-semibold text-text-secondary">
              <span>NIFTY 50 SPOT (NSE)</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-2xl font-black text-text-primary">{niftySpot.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
              <span className="text-xs font-bold text-text-secondary">Spot Index</span>
            </div>
            <div className="mt-2 text-[10px] text-text-secondary">
              Live Real-Time Spot Index (Yahoo Finance)
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-500" />
          </div>
        </FadeIn>

        {/* Arbitrage Spread Premium / Discount */}
        <FadeIn delay={0.15}>
          <div className="p-6 bg-bg-secondary border border-border-custom rounded-xl relative overflow-hidden shadow-sm hover:border-brand-gold/20 transition-all">
            <div className="flex justify-between items-start text-xs font-semibold text-text-secondary">
              <span>ARBITRAGE PREMIUM / SPREAD</span>
              <ArrowRightLeft size={14} className="text-text-secondary" />
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className={`text-2xl font-black ${isPremium ? 'text-emerald-500' : 'text-rose-500'}`}>
                {isPremium ? '+' : ''}{premiumPoints.toFixed(2)}
              </span>
              <span className={`text-xs font-extrabold px-1.5 py-0.5 rounded ${isPremium ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                {premiumPct}% {isPremium ? 'Premium' : 'Discount'}
              </span>
            </div>
            <div className="mt-2 text-[10px] text-text-secondary">
              Indicates expected market opening gap direction
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-500" />
          </div>
        </FadeIn>
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Line Chart Section */}
        <div className="lg:col-span-2 bg-bg-secondary border border-border-custom rounded-xl p-6 shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-sm font-bold text-text-primary uppercase tracking-wide">Historical Price Momentum</h2>
            <span className="text-[10px] font-mono bg-bg-primary border border-border-custom text-text-secondary px-2.5 py-1 rounded">Daily Timeframe</span>
          </div>

          <div className="w-full h-[320px]">
            {chartData.length > 0 && (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 10, right: 10, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border-custom/40" />
                  <XAxis dataKey="time" className="text-[9px] font-mono fill-text-secondary" tickLine={false} />
                  <YAxis domain={['auto', 'auto']} className="text-[9px] font-mono fill-text-secondary" axisLine={false} tickLine={false} />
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
                  <Line
                    type="monotone"
                    dataKey="price"
                    name="Gift Nifty Index"
                    stroke="var(--brand-gold)"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Arbitrage Calculator Widget */}
        <div className="bg-bg-secondary border border-border-custom rounded-xl p-6 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <h2 className="text-sm font-bold text-text-primary uppercase tracking-wide flex items-center gap-1.5">
              <Calculator size={16} className="text-brand-gold" />
              <span>GIFT City Arbitrage Desk</span>
            </h2>
            <p className="text-xs text-text-secondary leading-relaxed">
              Calculate expected domestic Nifty 50 equivalent contract value based on live Gift Nifty Index quotes.
            </p>

            <div className="space-y-3 pt-2">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-text-secondary uppercase">Gift Nifty Price (USD)</label>
                <input
                  type="number"
                  value={calcGiftPrice}
                  onChange={(e) => setCalcGiftPrice(e.target.value)}
                  className="w-full bg-bg-primary border border-border-custom rounded-lg p-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-gold/60 font-mono"
                  placeholder="e.g. 24400"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-text-secondary uppercase">USD - INR Forex Rate</label>
                <input
                  type="number"
                  value={calcUsdinr}
                  onChange={(e) => setCalcUsdinr(e.target.value)}
                  className="w-full bg-bg-primary border border-border-custom rounded-lg p-2.5 text-xs text-text-primary focus:outline-none focus:border-brand-gold/60 font-mono"
                  placeholder="e.g. 83.50"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-border-custom/60 space-y-3">
            <div className="flex justify-between items-center text-xs font-semibold">
              <span className="text-text-secondary">Estimated Domestic Spot:</span>
              <span className="text-text-primary font-mono">{calculatedDomesticEquiv.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between items-center text-xs font-semibold">
              <span className="text-text-secondary">Expected Prem / Disc:</span>
              <span className={`font-mono ${isPremium ? 'text-emerald-500' : 'text-rose-500'}`}>
                {isPremium ? '+' : ''}{premiumPoints.toFixed(2)} pts
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Historical Data Table Section */}
      <FadeIn delay={0.2}>
        <div className="bg-bg-secondary border border-border-custom rounded-xl p-6 shadow-sm overflow-hidden mt-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-sm font-bold text-text-primary uppercase tracking-wide">Historical Data</h2>
            <span className="text-[10px] font-mono bg-bg-primary border border-border-custom text-text-secondary px-2.5 py-1 rounded">Daily Timeframe</span>
          </div>

          {historicalData.length > 0 ? (
            <div className="overflow-x-auto w-full">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border-custom/50">
                    <th className="py-3 px-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">Date</th>
                    <th className="py-3 px-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">Close</th>
                    <th className="py-3 px-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">Open</th>
                    <th className="py-3 px-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">High</th>
                    <th className="py-3 px-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">Low</th>
                    <th className="py-3 px-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">Vol.</th>
                    <th className="py-3 px-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">Change %</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-custom/30">
                  {historicalData.map((row, idx) => {
                    const isPositive = row.change.includes('+');
                    const isNegative = row.change.includes('-');
                    return (
                      <tr key={idx} className="hover:bg-bg-primary/50 transition-colors">
                        <td className="py-3 px-4 text-xs font-mono text-text-primary">{row.date}</td>
                        <td className="py-3 px-4 text-xs font-mono font-bold text-text-primary">{row.price}</td>
                        <td className="py-3 px-4 text-xs font-mono text-text-secondary">{row.open}</td>
                        <td className="py-3 px-4 text-xs font-mono text-text-secondary">{row.high}</td>
                        <td className="py-3 px-4 text-xs font-mono text-text-secondary">{row.low}</td>
                        <td className="py-3 px-4 text-xs font-mono text-text-secondary">{row.vol}</td>
                        <td className={`py-3 px-4 text-xs font-bold font-mono ${isPositive ? 'text-emerald-500' : isNegative ? 'text-rose-500' : 'text-text-secondary'}`}>
                          {row.change}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <RefreshCw className="animate-spin text-text-secondary mb-3" size={24} />
              <p className="text-xs font-medium text-text-secondary">Fetching data from Yahoo Finance...</p>
            </div>
          )}
        </div>
      </FadeIn>
    </div>
  );
}
