'use client';

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function OIChart({ data }) {
  // Format data for chart
  const chartData = data.map(r => ({
    strike: r.strikePrice,
    CallOI: r.CE?.openInterest || 0,
    PutOI: r.PE?.openInterest || 0,
  }));

  return (
    <div className="w-full h-[400px] bg-bg-secondary border border-border-custom rounded-xl p-4 shadow-sm">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" className="stroke-border-custom/50" />
          <XAxis dataKey="strike" className="text-[10px] font-mono fill-text-secondary" />
          <YAxis className="text-[10px] font-mono fill-text-secondary" />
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
          <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
          <Bar dataKey="CallOI" name="Call Open Interest" fill="#ef4444" radius={[4, 4, 0, 0]} />
          <Bar dataKey="PutOI" name="Put Open Interest" fill="#10b981" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
