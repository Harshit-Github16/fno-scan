'use client';

import React from 'react';

export default function OptionChainTable({ rows, spotPrice }) {
  return (
    <div className="w-full overflow-x-auto rounded-xl border border-border-custom bg-bg-secondary shadow-lg">
      <table className="w-full text-[11px] font-mono border-collapse">
        <thead>
          {/* Main Headers */}
          <tr className="border-b border-border-custom bg-bg-primary/80 text-[10px] font-bold uppercase tracking-wider text-text-secondary">
            <th colSpan="5" className="p-3 text-center border-r border-border-custom/60 text-rose-500 bg-rose-500/5">
              CALLS (CE)
            </th>
            <th className="p-3 text-center bg-brand-gold/10 text-brand-gold font-extrabold">
              STRIKE
            </th>
            <th colSpan="5" className="p-3 text-center border-l border-border-custom/60 text-emerald-500 bg-emerald-500/5">
              PUTS (PE)
            </th>
          </tr>
          {/* Sub Headers */}
          <tr className="border-b border-border-custom bg-bg-primary/50 text-[9px] font-extrabold text-text-secondary uppercase">
            <th className="p-2.5 text-right">OI</th>
            <th className="p-2.5 text-right">Chg OI</th>
            <th className="p-2.5 text-right">Vol</th>
            <th className="p-2.5 text-right">IV</th>
            <th className="p-2.5 text-right border-r border-border-custom/60">LTP</th>
            
            <th className="p-2.5 text-center bg-brand-gold/5 font-extrabold text-brand-gold">Strike</th>
            
            <th className="p-2.5 text-left border-l border-border-custom/60">LTP</th>
            <th className="p-2.5 text-left">IV</th>
            <th className="p-2.5 text-left">Vol</th>
            <th className="p-2.5 text-left">Chg OI</th>
            <th className="p-2.5 text-left">OI</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border-custom/40 text-text-primary">
          {rows.map((row, idx) => {
            const strike = row.strikePrice;
            const ce = row.CE || {};
            const pe = row.PE || {};

            // ITM Calculations
            const isCallITM = strike < spotPrice;
            const isPutITM = strike > spotPrice;

            // Find closest strike for ATM highlighting
            const isATM = Math.abs(strike - spotPrice) <= 25; // Nifty step ATM indicator

            return (
              <tr 
                key={idx} 
                className={`hover:bg-brand-gold/5 transition-colors ${
                  isATM ? 'bg-brand-gold/10 font-bold border-y border-brand-gold/30' : ''
                }`}
              >
                {/* CALLS COLUMN */}
                <td className={`p-2.5 text-right ${isCallITM ? 'bg-brand-gold/5 dark:bg-brand-gold/5 text-text-primary' : 'text-text-secondary'}`}>
                  {ce.openInterest?.toLocaleString('en-IN') || '-'}
                </td>
                <td className={`p-2.5 text-right ${
                  ce.changeinOpenInterest >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                } ${isCallITM ? 'bg-brand-gold/5' : ''}`}>
                  {ce.changeinOpenInterest ? (ce.changeinOpenInterest > 0 ? '+' : '') + ce.changeinOpenInterest.toLocaleString('en-IN') : '-'}
                </td>
                <td className={`p-2.5 text-right text-text-secondary ${isCallITM ? 'bg-brand-gold/5' : ''}`}>
                  {ce.totalTradedVolume?.toLocaleString('en-IN') || '-'}
                </td>
                <td className={`p-2.5 text-right text-text-secondary ${isCallITM ? 'bg-brand-gold/5' : ''}`}>
                  {ce.impliedVolatility || '-'}
                </td>
                <td className={`p-2.5 text-right font-black text-brand-gold border-r border-border-custom/60 ${isCallITM ? 'bg-brand-gold/5' : ''}`}>
                  ₹{ce.lastPrice || '-'}
                </td>

                {/* STRIKE COLUMN */}
                <td className={`p-2.5 text-center font-black bg-bg-primary/80 text-text-primary ${
                  isATM ? 'text-brand-gold scale-105 shadow-inner' : 'border-x border-border-custom/30'
                }`}>
                  {strike}
                </td>

                {/* PUTS COLUMN */}
                <td className={`p-2.5 text-left font-black text-brand-gold border-l border-border-custom/60 ${isPutITM ? 'bg-brand-gold/5' : ''}`}>
                  ₹{pe.lastPrice || '-'}
                </td>
                <td className={`p-2.5 text-left text-text-secondary ${isPutITM ? 'bg-brand-gold/5' : ''}`}>
                  {pe.impliedVolatility || '-'}
                </td>
                <td className={`p-2.5 text-left text-text-secondary ${isPutITM ? 'bg-brand-gold/5' : ''}`}>
                  {pe.totalTradedVolume?.toLocaleString('en-IN') || '-'}
                </td>
                <td className={`p-2.5 text-left ${
                  pe.changeinOpenInterest >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                } ${isPutITM ? 'bg-brand-gold/5' : ''}`}>
                  {pe.changeinOpenInterest ? (pe.changeinOpenInterest > 0 ? '+' : '') + pe.changeinOpenInterest.toLocaleString('en-IN') : '-'}
                </td>
                <td className={`p-2.5 text-left ${isPutITM ? 'bg-brand-gold/5 dark:bg-brand-gold/5 text-text-primary' : 'text-text-secondary'}`}>
                  {pe.openInterest?.toLocaleString('en-IN') || '-'}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
