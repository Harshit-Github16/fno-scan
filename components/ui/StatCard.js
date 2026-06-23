import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function StatCard({ title, value, change, pctChange, subtitle, type = 'default' }) {
  const isPositive = pctChange >= 0;
  
  return (
    <div className="bg-bg-secondary border border-border-custom p-5 rounded-xl shadow-sm transition-all duration-300 hover:shadow-md hover:border-brand-gold/40">
      <span className="text-[10px] text-text-secondary font-bold uppercase tracking-wider">{title}</span>
      <div className="mt-2 flex items-baseline justify-between">
        <span className="text-2xl font-black font-mono text-text-primary tracking-tight">
          {value}
        </span>
        {pctChange !== undefined && (
          <span className={`inline-flex items-center text-xs font-bold font-mono px-2 py-0.5 rounded ${
            isPositive ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
          }`}>
            {isPositive ? <ArrowUpRight className="mr-0.5 h-3.5 w-3.5" /> : <ArrowDownRight className="mr-0.5 h-3.5 w-3.5" />}
            {Math.abs(pctChange).toFixed(2)}%
          </span>
        )}
      </div>
      {(subtitle || change !== undefined) && (
        <div className="mt-2 text-xs text-text-secondary">
          {change !== undefined && (
            <span className={isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}>
              {change >= 0 ? '+' : ''}{change}
            </span>
          )}
          {subtitle && <span className="ml-1">{subtitle}</span>}
        </div>
      )}
    </div>
  );
}
